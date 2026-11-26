'use client';
import { useCart } from '@/context/CartContext';
import { ShoppingCart, Zap } from 'lucide-react';
import { useRouter } from 'next/navigation';
import type { Product } from '@/lib/db';

export default function AddToCartButton({ product, emoji }: { product: Product; emoji: string }) {
  const { addItem } = useCart();
  const router = useRouter();

  const handleBuyNow = () => {
    addItem({ id: product.id, name: product.name, price: product.price, image: emoji, category: product.category });
    router.push('/cart');
  };

  return (
    <div className="flex gap-3 flex-wrap">
      <button
        onClick={() => addItem({ id: product.id, name: product.name, price: product.price, image: emoji, category: product.category })}
        disabled={product.stock === 0}
        className="btn-primary flex-1 flex items-center justify-center gap-2 py-3.5 disabled:opacity-40 disabled:cursor-not-allowed"
      >
        <ShoppingCart className="w-5 h-5" />
        Add to Cart
      </button>
      <button
        onClick={handleBuyNow}
        disabled={product.stock === 0}
        className="btn-outline flex-1 flex items-center justify-center gap-2 py-3.5 border-amber-500/50 hover:border-amber-500 hover:bg-amber-500/10 text-amber-400 disabled:opacity-40"
      >
        <Zap className="w-5 h-5" />
        Buy Now
      </button>
    </div>
  );
}
