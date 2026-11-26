'use client';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { formatPrice } from '@/lib/utils';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import Link from 'next/link';

export default function CheckoutPage() {
  const { state, clearCart } = useCart();
  const { user } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: user?.username || '', email: user?.email || '', address: '', city: '', pin: '', phone: '', payment: 'cod' });

  const { items, total } = state;
  const shipping = total >= 999 ? 0 : 99;
  const tax = Math.round(total * 0.18);
  const grand = total + shipping + tax;

  if (items.length === 0) {
    return (
      <div className="text-center py-24">
        <h2 className="text-2xl font-bold mb-4">Your cart is empty</h2>
        <Link href="/shop" className="btn-primary">Go Shopping</Link>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.address || !form.phone) { toast.error('Please fill all fields'); return; }
    setLoading(true);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user?.id || 2,
          items: items.map(i => ({ product_id: i.id, quantity: i.quantity, price: i.price })),
          total: grand,
          address: `${form.address}, ${form.city} - ${form.pin}`,
          phone: form.phone,
        }),
      });
      if (res.ok) {
        clearCart();
        toast.success('Order placed successfully! 🎉');
        router.push('/orders');
      } else {
        toast.error('Failed to place order. Try again.');
      }
    } catch {
      toast.error('Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="section-title mb-8">Checkout</h1>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Contact */}
          <div className="card p-6">
            <h2 className="font-bold mb-4">Contact Information</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Full Name</label>
                <input className="input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Email</label>
                <input type="email" className="input" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Phone</label>
                <input type="tel" className="input" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="+91 98765 43210" required />
              </div>
            </div>
          </div>

          {/* Address */}
          <div className="card p-6">
            <h2 className="font-bold mb-4">Shipping Address</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Address Line</label>
                <input className="input" value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} placeholder="House No, Street, Area" required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1.5">City</label>
                  <input className="input" value={form.city} onChange={e => setForm({ ...form, city: e.target.value })} required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1.5">PIN Code</label>
                  <input className="input" value={form.pin} onChange={e => setForm({ ...form, pin: e.target.value })} required />
                </div>
              </div>
            </div>
          </div>

          {/* Payment */}
          <div className="card p-6">
            <h2 className="font-bold mb-4">Payment Method</h2>
            <div className="space-y-3">
              {[
                { value: 'cod', label: '💵 Cash on Delivery', desc: 'Pay when you receive' },
                { value: 'upi', label: '📱 UPI Payment', desc: 'GPay, PhonePe, Paytm' },
                { value: 'card', label: '💳 Credit / Debit Card', desc: 'Visa, Mastercard, Rupay' },
              ].map(opt => (
                <label key={opt.value} className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition-colors ${form.payment === opt.value ? 'border-primary-500 bg-primary-500/10' : 'border-border hover:border-primary-500/50'}`}>
                  <input type="radio" name="payment" value={opt.value} checked={form.payment === opt.value} onChange={e => setForm({ ...form, payment: e.target.value })} className="accent-primary-500" />
                  <div>
                    <div className="font-medium text-sm">{opt.label}</div>
                    <div className="text-slate-400 text-xs">{opt.desc}</div>
                  </div>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Order summary */}
        <div>
          <div className="card p-6 sticky top-24">
            <h2 className="font-bold mb-4">Order Summary</h2>
            <div className="space-y-3 mb-6 max-h-60 overflow-y-auto pr-1">
              {items.map(item => (
                <div key={item.id} className="flex gap-3 items-center">
                  <span className="text-2xl">{item.image}</span>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium line-clamp-1">{item.name}</div>
                    <div className="text-xs text-slate-400">Qty: {item.quantity}</div>
                  </div>
                  <div className="text-sm font-semibold shrink-0">{formatPrice(item.price * item.quantity)}</div>
                </div>
              ))}
            </div>
            <div className="border-t border-border pt-4 space-y-2 text-sm mb-4">
              <div className="flex justify-between text-slate-300"><span>Subtotal</span><span>{formatPrice(total)}</span></div>
              <div className="flex justify-between text-slate-300"><span>Shipping</span><span className={shipping === 0 ? 'text-green-400' : ''}>{shipping === 0 ? 'FREE' : formatPrice(shipping)}</span></div>
              <div className="flex justify-between text-slate-300"><span>GST (18%)</span><span>{formatPrice(tax)}</span></div>
              <div className="flex justify-between font-bold text-base pt-2 border-t border-border"><span>Total</span><span className="gradient-text">{formatPrice(grand)}</span></div>
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full py-3.5 disabled:opacity-60">
              {loading ? 'Placing Order…' : '🛒 Place Order'}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
