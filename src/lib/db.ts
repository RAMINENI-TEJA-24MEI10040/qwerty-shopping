import { createClient } from '@libsql/client';

const url = process.env.TURSO_DATABASE_URL;
const authToken = process.env.TURSO_AUTH_TOKEN;

if (!url) throw new Error('TURSO_DATABASE_URL is required');
if (!authToken) throw new Error('TURSO_AUTH_TOKEN is required');

// Singleton pattern for serverless environments
let client: ReturnType<typeof createClient> | null = null;

export function getDb() {
  if (!client) {
    client = createClient({ url: url!, authToken: authToken! });
  }
  return client;
}

export type Product = {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  stock: number;
  rating: number;
};

export type User = {
  id: number;
  username: string;
  email: string;
  password: string;
  role: 'user' | 'admin';
  bio: string | null;
  created_at: string;
};

export type CartItem = {
  id: number;
  user_id: number;
  product_id: number;
  quantity: number;
  price: number;
};

export type Order = {
  id: number;
  user_id: number;
  total: number;
  status: 'pending' | 'shipped' | 'delivered' | 'cancelled';
  address: string;
  phone: string;
  created_at: string;
};

export type OrderItem = {
  id: number;
  order_id: number;
  product_id: number;
  quantity: number;
  price: number;
};
