import { API_BASE_URL } from './config';

export const BASE_URL = API_BASE_URL;

const defaultHeaders = (token?: string) => ({
  Accept: 'application/ld+json',
  'Content-Type': 'application/ld+json',
  ...(token ? { Authorization: `Bearer ${token}` } : {}),
});

export interface ProductItem {
  id: number;
  name: string;
  description?: string;
  price?: string;
  stock?: number;
  image?: string;
}

export interface BackendOrder {
  id: number;
  description?: string;
  price?: string;
  quantity?: number;
  totalAmount?: string;
  status?: string;
  Product?: string[];
  createdAt?: string;
}

const extractCollection = <T>(payload: any): T[] => {
  if (Array.isArray(payload)) {
    return payload as T[];
  }

  if (Array.isArray(payload?.member)) {
    return payload.member as T[];
  }

  if (Array.isArray(payload?.['hydra:member'])) {
    return payload['hydra:member'] as T[];
  }

  return [];
};

export async function fetchProducts(token?: string): Promise<ProductItem[]> {
  const response = await fetch(`${API_BASE_URL}/products`, {
    method: 'GET',
    headers: defaultHeaders(token),
  });

  if (!response.ok) {
    const payload = await response.text();
    throw new Error(payload || `Failed to load products (${response.status})`);
  }

  const payload = await response.json();
  return extractCollection<ProductItem>(payload);
}

export async function createOrder(token: string, product: ProductItem): Promise<BackendOrder> {
  const unitPrice = Number(product.price || 0);
  const totalAmount = unitPrice.toFixed(2);
  
  // Create current timestamp
  const createdAt = new Date().toISOString();

  const response = await fetch(`${API_BASE_URL}/orders`, {
    method: 'POST',
    headers: defaultHeaders(token),
    body: JSON.stringify({
      description: product.name,
      price: totalAmount,
      quantity: 1,
      totalAmount,
      status: 'pending',
      Product: [`/api/products/${product.id}`],
      createdAt,
    }),
  });

  if (!response.ok) {
    const payload = await response.text();
    throw new Error(payload || `Failed to add product to cart (${response.status})`);
  }

  return await response.json();
}

export async function updateOrder(token: string, order: BackendOrder, status = 'completed'): Promise<BackendOrder> {
  const response = await fetch(`${API_BASE_URL}/orders/${order.id}`, {
    method: 'PUT',
    headers: defaultHeaders(token),
    body: JSON.stringify({
      description: order.description || '',
      price: order.price || '0.00',
      quantity: order.quantity ?? 1,
      totalAmount: order.totalAmount || order.price || '0.00',
      status,
      Product: order.Product ?? [],
      createdAt: order.createdAt || new Date().toISOString(),
    }),
  });

  if (!response.ok) {
    const payload = await response.text();
    throw new Error(payload || `Failed to update order (${response.status})`);
  }

  return await response.json();
}
