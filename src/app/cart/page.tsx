'use client';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/lib/utils';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function CartPage() {
  const { state, removeItem, updateQty } = useCart();
  const { items, total } = state;

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center">
        <div className="text-8xl mb-6">🛒</div>
        <h2 className="text-3xl font-bold mb-4">Your cart is empty</h2>
        <p className="text-slate-400 mb-8">Add some awesome products to get started!</p>
        <Link href="/shop" className="btn-primary text-lg py-3 px-8 inline-flex items-center gap-2">
          <ShoppingBag className="w-5 h-5" /> Start Shopping
        </Link>
      </div>
    );
  }

  const shipping = total >= 999 ? 0 : 99;
  const tax = Math.round(total * 0.18);
  const grandTotal = total + shipping + tax;

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="section-title mb-8">Your <span className="gradient-text">Cart</span></h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map(item => (
            <div key={item.id} className="card flex items-center gap-4 p-4">
              <div className="bg-slate-800 rounded-xl w-16 h-16 flex items-center justify-center text-3xl shrink-0">
                {item.image}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold truncate">{item.name}</h3>
                <span className="text-slate-400 text-sm">{item.category}</span>
                <div className="price-text text-sm mt-0.5">{formatPrice(item.price)}</div>
              </div>
              {/* Qty controls */}
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => updateQty(item.id, item.quantity - 1)}
                  className="w-8 h-8 rounded-lg bg-slate-700 hover:bg-slate-600 flex items-center justify-center transition-colors"
                >
                  <Minus className="w-3 h-3" />
                </button>
                <span className="w-8 text-center font-semibold">{item.quantity}</span>
                <button
                  onClick={() => updateQty(item.id, item.quantity + 1)}
                  className="w-8 h-8 rounded-lg bg-slate-700 hover:bg-slate-600 flex items-center justify-center transition-colors"
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>
              <div className="shrink-0 text-right">
                <div className="font-semibold">{formatPrice(item.price * item.quantity)}</div>
                <button onClick={() => removeItem(item.id)} className="text-red-400 hover:text-red-300 mt-1 transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div>
          <div className="card p-6 sticky top-24">
            <h2 className="font-bold text-lg mb-6">Order Summary</h2>
            <div className="space-y-3 text-sm mb-6">
              <div className="flex justify-between text-slate-300">
                <span>Subtotal ({items.reduce((s, i) => s + i.quantity, 0)} items)</span>
                <span>{formatPrice(total)}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Shipping</span>
                <span className={shipping === 0 ? 'text-green-400' : ''}>{shipping === 0 ? 'FREE' : formatPrice(shipping)}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>GST (18%)</span>
                <span>{formatPrice(tax)}</span>
              </div>
              {shipping > 0 && (
                <p className="text-xs text-amber-400 bg-amber-500/10 rounded-lg p-2">
                  Add {formatPrice(999 - total)} more for free shipping!
                </p>
              )}
            </div>
            <div className="border-t border-border pt-4 mb-6">
              <div className="flex justify-between font-bold text-lg">
                <span>Total</span>
                <span className="gradient-text">{formatPrice(grandTotal)}</span>
              </div>
            </div>
            <Link href="/checkout" className="btn-primary w-full flex items-center justify-center gap-2 py-3.5">
              Checkout <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/shop" className="btn-ghost w-full text-center mt-3 block text-sm">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
