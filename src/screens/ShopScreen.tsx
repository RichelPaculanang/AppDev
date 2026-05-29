import React, { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSelector } from 'react-redux';

import type { RootState } from '../app/reducers';
import { fetchProducts, createOrder, updateOrder, ProductItem, BackendOrder } from '../app/api/shop';
import { displayCheckoutNotification } from '../utils/notifications';
import { sendWebSocketMessage } from '../utils/websocket';

interface CartItem {
  productId: number;
  name: string;
  quantity: number;
  price: string;
  totalAmount: string;
}

import MainLayout from '../components/MainLayout';

const ShopScreen = () => {
  const { data } = useSelector((state: RootState) => state.auth);
  const token = data?.token;

  console.log('[ShopScreen] auth data:', data);
  console.log('[ShopScreen] token:', token);

  const [products, setProducts] = useState<ProductItem[]>([]);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [backendOrders, setBackendOrders] = useState<BackendOrder[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [addingProductId, setAddingProductId] = useState<number | null>(null);
  const [checkoutInProgress, setCheckoutInProgress] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const fetchProductsFromBackend = async () => {
      if (!token) {
        setError('Please log in to view the shop.');
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const items = await fetchProducts(token);

        if (!isMounted) {
          return;
        }

        setProducts(items);
      } catch (fetchError) {
        if (!isMounted) {
          return;
        }

        const message = fetchError instanceof Error ? fetchError.message : 'Unable to load products.';
        setError(message);
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchProductsFromBackend();

    return () => {
      isMounted = false;
    };
  }, [token]);

  const cartCount = useMemo(() => cartItems.reduce((total, item) => total + item.quantity, 0), [cartItems]);
  const cartTotal = useMemo(() => cartItems.reduce((total, item) => total + Number(item.totalAmount), 0), [cartItems]);
  const totalItems = useMemo(() => products.length, [products]);

  const addToCart = async (product: ProductItem) => {
    if (!token) {
      setError('Please log in to add items to your cart.');
      return;
    }

    const unitPrice = Number(product.price || 0);
    const totalAmount = unitPrice.toFixed(2);

    setAddingProductId(product.id);
    setError(null);
    setSuccessMessage(null);

    try {
      const createdOrder = await createOrder(token, product);

      setCartItems((currentCart) => {
        const existing = currentCart.find((item) => item.productId === product.id);

        if (existing) {
          return currentCart.map((item) =>
            item.productId === product.id
              ? {
                  ...item,
                  quantity: item.quantity + 1,
                  totalAmount: (Number(item.totalAmount) + unitPrice).toFixed(2),
                }
              : item,
          );
        }

        return [
          ...currentCart,
          {
            productId: product.id,
            name: product.name,
            quantity: 1,
            price: totalAmount,
            totalAmount,
          },
        ];
      });

      setBackendOrders((currentOrders) => [...currentOrders, createdOrder]);
      setSuccessMessage(`Added ${product.name} to your cart.`);
    } catch (fetchError) {
      const message = fetchError instanceof Error ? fetchError.message : 'Unable to add to cart.';
      setError(message);
    } finally {
      setAddingProductId(null);
    }
  };

  const checkoutCart = async () => {
    if (!token) {
      setError('Please log in to checkout.');
      return;
    }

    if (backendOrders.length === 0) {
      setError('Your cart is empty. Add products before checking out.');
      return;
    }

    setCheckoutInProgress(true);
    setError(null);
    setSuccessMessage(null);

    try {
      const checkoutTotal = cartTotal;
      const updatedOrders = await Promise.all(
        backendOrders.map((order) => updateOrder(token, order, 'completed')),
      );

      sendWebSocketMessage({
        type: 'orders.updated',
        orders: updatedOrders,
      });

      setCartItems([]);
      setBackendOrders([]);
      setSuccessMessage('Checkout complete. Your orders are now marked completed.');
      
      await displayCheckoutNotification(checkoutTotal);
    } catch (fetchError) {
      const message = fetchError instanceof Error ? fetchError.message : 'Unable to checkout.';
      setError(message);
    } finally {
      setCheckoutInProgress(false);
    }
  };

  return (
    <MainLayout>
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        <View style={styles.headerCard}>
          <Text style={styles.eyebrow}>Shop</Text>
          <Text style={styles.title}>Customer storefront</Text>
          <Text style={styles.subtitle}>
            Browse products from your Symfony backend and add them to your cart. {totalItems} item(s) are currently available.
          </Text>
        </View>

        <View style={styles.cartCard}>
          <View>
            <Text style={styles.cartTitle}>Cart summary</Text>
            <Text style={styles.cartText}>{cartCount} item(s) in cart</Text>
            <Text style={styles.cartText}>Total: ₱{cartTotal.toFixed(2)}</Text>
          </View>
          <Text style={styles.cartHint}>Your cart is synced to backend orders in pending status.</Text>

          <TouchableOpacity
            style={[styles.checkoutButton, checkoutInProgress && styles.checkoutButtonDisabled]}
            onPress={checkoutCart}
            disabled={checkoutInProgress || cartItems.length === 0}
          >
            <Text style={styles.checkoutButtonText}>
              {checkoutInProgress ? 'Checking out...' : 'Checkout'}
            </Text>
          </TouchableOpacity>
        </View>

        {loading && (
          <View style={styles.stateCard}>
            <ActivityIndicator size="large" color="#2563eb" />
            <Text style={styles.stateText}>Loading products...</Text>
          </View>
        )}

        {!loading && error && (
          <View style={styles.stateCard}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        )}

        {!loading && successMessage && (
          <View style={styles.successCard}>
            <Text style={styles.successText}>{successMessage}</Text>
          </View>
        )}

        {!loading && !error && products.length === 0 && (
          <View style={styles.stateCard}>
            <Text style={styles.stateText}>No products were returned by the backend.</Text>
          </View>
        )}

        {!loading && !error && products.map((product) => (
          <View key={product.id} style={styles.productCard}>
            {product.image ? (
              <Image source={{ uri: product.image }} style={styles.productImage} resizeMode="cover" />
            ) : (
              <View style={styles.imagePlaceholder}>
                <Text style={styles.placeholderText}>No image</Text>
              </View>
            )}

            <View style={styles.productDetails}>
              <Text style={styles.productName}>{product.name}</Text>
              <Text style={styles.productDescription}>{product.description || 'No description available.'}</Text>

              <View style={styles.footerRow}>
                <View>
                  <Text style={styles.productPrice}>₱{Number(product.price || 0).toFixed(2)}</Text>
                  <Text style={styles.productStock}>Stock: {product.stock ?? 0}</Text>
                </View>

                <TouchableOpacity
                  style={[styles.addButton, addingProductId === product.id && styles.addButtonDisabled]}
                  onPress={() => addToCart(product)}
                  disabled={addingProductId === product.id}
                >
                  <Text style={styles.addButtonText}>
                    {addingProductId === product.id ? 'Adding...' : 'Add to cart'}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
    </MainLayout>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f5f5f5',
  },
  content: {
    padding: 20,
    gap: 16,
    paddingBottom: 130, // Space for floating bar
    paddingTop: 60,    // Space since header is hidden
  },
  headerCard: {
    backgroundColor: '#0f172a',
    borderRadius: 16,
    padding: 24,
  },
  eyebrow: {
    color: '#cbd5e1',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  title: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 8,
  },
  subtitle: {
    color: '#e2e8f0',
    fontSize: 15,
    lineHeight: 22,
  },
  cartCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 18,
    gap: 8,
  },
  cartTitle: {
    color: '#111827',
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 4,
  },
  cartText: {
    color: '#374151',
    fontSize: 15,
    lineHeight: 22,
  },
  cartHint: {
    color: '#6b7280',
    fontSize: 13,
    lineHeight: 18,
  },
  stateCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
  },
  stateText: {
    color: '#4b5563',
    fontSize: 15,
    marginTop: 12,
  },
  errorText: {
    color: '#dc2626',
    fontSize: 15,
    fontWeight: '700',
    textAlign: 'center',
  },
  successCard: {
    backgroundColor: '#dcfce7',
    borderRadius: 16,
    padding: 16,
  },
  successText: {
    color: '#166534',
    fontSize: 15,
    fontWeight: '700',
  },
  productCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    overflow: 'hidden',
  },
  productImage: {
    width: '100%',
    height: 180,
    backgroundColor: '#e5e7eb',
  },
  imagePlaceholder: {
    width: '100%',
    height: 180,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#e5e7eb',
  },
  placeholderText: {
    color: '#6b7280',
    fontSize: 14,
  },
  productDetails: {
    padding: 16,
  },
  productName: {
    color: '#111827',
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 6,
  },
  productDescription: {
    color: '#4b5563',
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 12,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
  },
  productPrice: {
    color: '#2563eb',
    fontSize: 18,
    fontWeight: '800',
  },
  productStock: {
    color: '#374151',
    fontSize: 14,
    fontWeight: '600',
    marginTop: 4,
  },
  addButton: {
    backgroundColor: '#2563eb',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
  },
  addButtonDisabled: {
    backgroundColor: '#93c5fd',
  },
  addButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '700',
  },
  checkoutButton: {
    backgroundColor: '#0f172a',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  checkoutButtonDisabled: {
    backgroundColor: '#64748b',
  },
  checkoutButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '800',
  },
});

export default ShopScreen;
