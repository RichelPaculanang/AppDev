import React, { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSelector } from 'react-redux';

import type { RootState } from '../app/reducers';
import { subscribeWebSocket } from '../utils/websocket';

interface OrderItem {
  id: number;
  description?: string;
  price?: string;
  quantity?: number;
  totalAmount?: string;
  status?: string;
  createdAt?: string;
}

import { API_BASE_URL } from '../app/api/config';

const extractOrders = (payload: any): OrderItem[] => {
  if (Array.isArray(payload)) {
    return payload as OrderItem[];
  }

  if (Array.isArray(payload?.member)) {
    return payload.member as OrderItem[];
  }

  if (Array.isArray(payload?.['hydra:member'])) {
    return payload['hydra:member'] as OrderItem[];
  }

  return [];
};

import MainLayout from '../components/MainLayout';

const OrdersScreen = () => {
  const { data } = useSelector((state: RootState) => state.auth);
  const token = data?.token;

  const [orders, setOrders] = useState<OrderItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    const fetchOrders = async () => {
      if (!token) {
        setError('Please log in to view your orders.');
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const response = await fetch(`${API_BASE_URL}/orders`, {
          method: 'GET',
          headers: {
            Accept: 'application/ld+json',
            'Content-Type': 'application/ld+json',
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error(`Failed to load orders (${response.status})`);
        }

        const payload = await response.json();

        if (!isMounted) {
          return;
        }

        setOrders(extractOrders(payload));
      } catch (fetchError) {
        if (!isMounted) {
          return;
        }

        const message = fetchError instanceof Error ? fetchError.message : 'Unable to load orders.';
        setError(message);
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchOrders();

    // SMART POLLING FALLBACK - Check every 10 seconds in case WebSocket fails
    const pollingInterval = setInterval(fetchOrders, 10000);

    const unsubscribe = subscribeWebSocket((message) => {
      if (!isMounted) {
        return;
      }

      if (message?.type === 'order.updated' || message?.type === 'orders.updated' || message?.type === 'order.created') {
        fetchOrders();
      }
    });

    return () => {
      isMounted = false;
      unsubscribe();
    };
  }, [token]);

  const totalOrders = useMemo(() => orders.length, [orders]);

  return (
    <MainLayout>
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        <View style={styles.headerCard}>
          <Text style={styles.eyebrow}>Orders</Text>
          <Text style={styles.title}>My orders</Text>
          <Text style={styles.subtitle}>
            View your backend orders synced from API Platform. {totalOrders} order(s) are available.
          </Text>
        </View>

        {loading && (
          <View style={styles.stateCard}>
            <ActivityIndicator size="large" color="#2563eb" />
            <Text style={styles.stateText}>Loading orders...</Text>
          </View>
        )}

        {!loading && error && (
          <View style={styles.stateCard}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        )}

        {!loading && !error && orders.length === 0 && (
          <View style={styles.stateCard}>
            <Text style={styles.stateText}>No orders were returned by the backend.</Text>
          </View>
        )}

        {!loading && !error && orders.map((order) => {
          const statusStyle =
            order.status === 'processing'
              ? styles.processing
              : order.status === 'completed'
                ? styles.completed
                : styles.pending;

          return (
            <View key={order.id} style={styles.orderCard}>
              <View style={styles.orderHeaderRow}>
                <Text style={styles.orderId}>Order #{order.id}</Text>
                <Text style={[styles.statusBadge, statusStyle]}>
                  {order.status || 'pending'}
                </Text>
              </View>

              <Text style={styles.orderDescription}>{order.description || 'No description provided.'}</Text>

            <View style={styles.metaRow}>
              <Text style={styles.metaLabel}>Quantity</Text>
              <Text style={styles.metaValue}>{order.quantity ?? 0}</Text>
            </View>

            <View style={styles.metaRow}>
              <Text style={styles.metaLabel}>Unit price</Text>
              <Text style={styles.metaValue}>₱{Number(order.price || 0).toFixed(2)}</Text>
            </View>

            <View style={styles.metaRow}>
              <Text style={styles.metaLabel}>Total amount</Text>
              <Text style={styles.metaValue}>₱{Number(order.totalAmount || 0).toFixed(2)}</Text>
            </View>

              <View style={styles.metaRow}>
                <Text style={styles.metaLabel}>Created</Text>
                <Text style={styles.metaValue}>{order.createdAt || 'Unknown'}</Text>
              </View>
            </View>
          );
        })}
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
  orderCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 18,
  },
  orderHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  orderId: {
    color: '#111827',
    fontSize: 18,
    fontWeight: '800',
  },
  statusBadge: {
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'capitalize',
  },
  pending: {
    backgroundColor: '#fef3c7',
    color: '#92400e',
  },
  processing: {
    backgroundColor: '#dbeafe',
    color: '#1d4ed8',
  },
  completed: {
    backgroundColor: '#dcfce7',
    color: '#166534',
  },
  orderDescription: {
    color: '#4b5563',
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 14,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  metaLabel: {
    color: '#6b7280',
    fontSize: 14,
    fontWeight: '600',
  },
  metaValue: {
    color: '#111827',
    fontSize: 14,
    fontWeight: '700',
  },
});

export default OrdersScreen;
