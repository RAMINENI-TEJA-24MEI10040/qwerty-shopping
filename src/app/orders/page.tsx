'use client';
import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { formatPrice } from '@/lib/utils';
import { Package, Clock, Truck, CheckCircle, XCircle } from 'lucide-react';
import Link from 'next/link';

const STATUS_CONFIG = {
  pending: { icon: <Clock className="w-4 h-4" />, label: 'Pending', color: 'text-amber-400 bg-amber-500/10 border-amber-500/30' },
  shipped: { icon: <Truck className="w-4 h-4" />, label: 'Shipped', color: 'text-blue-400 bg-blue-500/10 border-blue-500/30' },
  delivered: { icon: <CheckCircle className="w-4 h-4" />, label: 'Delivered', color: 'text-green-400 bg-green-500/10 border-green-500/30' },
  cancelled: { icon: <XCircle className="w-4 h-4" />, label: 'Cancelled', color: 'text-red-400 bg-red-500/10 border-red-500/30' },
};

type Order = { id: number; total: number; status: string; address: string; phone: string; created_at: string };

export default function OrdersPage() {
  const { user } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) { setLoading(false); return; }
    fetch(`/api/orders?userId=${user.id}`)
      .then(r => r.json())
      .then(d => setOrders(d.orders || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [user]);

  if (!user) {
    return (
      <div className="text-center py-24">
        <div className="text-6xl mb-4">🔒</div>
        <h2 className="text-2xl font-bold mb-4">Please sign in to view your orders</h2>
        <Link href="/login" className="btn-primary">Sign In</Link>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24">
        <div className="spinner" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="section-title mb-8">My <span className="gradient-text">Orders</span></h1>

      {orders.length === 0 ? (
        <div className="text-center py-20">
          <div className="text-6xl mb-4">📦</div>
          <h2 className="text-2xl font-bold mb-4">No orders yet</h2>
          <p className="text-slate-400 mb-8">Start shopping to see your orders here!</p>
          <Link href="/shop" className="btn-primary">Shop Now</Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map(order => {
            const status = STATUS_CONFIG[order.status as keyof typeof STATUS_CONFIG] || STATUS_CONFIG.pending;
            return (
              <div key={order.id} className="card p-6">
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div>
                    <div className="text-slate-400 text-xs mb-1">Order #{String(order.id).padStart(5, '0')}</div>
                    <div className="font-bold text-lg gradient-text">{formatPrice(order.total)}</div>
                  </div>
                  <div className={`flex items-center gap-1.5 badge border ${status.color}`}>
                    {status.icon} {status.label}
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-400">
                  <div><span className="text-slate-300 font-medium">📍 Address:</span> {order.address}</div>
                  <div><span className="text-slate-300 font-medium">📞 Phone:</span> {order.phone}</div>
                  <div><span className="text-slate-300 font-medium">🗓 Date:</span> {new Date(order.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
