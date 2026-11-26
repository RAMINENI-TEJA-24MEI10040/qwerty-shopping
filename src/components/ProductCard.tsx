'use client';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/lib/utils';
import { ShoppingCart, Star } from 'lucide-react';
import Link from 'next/link';

type Props = {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  stock: number;
  rating: number;
};

const EMOJI_MAP: Record<string, string> = {
  Laptops: '💻', Smartphones: '📱', Accessories: '🎧',
  Tablets: '📲', Cameras: '📷', Gaming: '🎮',
};

export default function ProductCard({ id, name, description, price, category, image, stock, rating }: Props) {
  const { addItem } = useCart();
  const emoji = image?.length <= 4 ? image : (EMOJI_MAP[category] || '📦');

  return (
    <div className="product-card flex flex-col h-full">
      {/* Image / Emoji Display */}
      <Link href={`/product/${id}`} className="block">
        <div className="relative bg-gradient-to-br from-slate-800 to-slate-900 rounded-t-2xl h-52 flex items-center justify-center overflow-hidden group-hover:scale-105 transition-transform">
          {/* Category badge */}
          <span className="absolute top-3 left-3 badge bg-primary-500/20 text-primary-400 border border-primary-500/30 text-xs">
            {category}
          </span>
          {/* Stock badge */}
          {stock <= 5 && stock > 0 && (
            <span className="absolute top-3 right-3 badge bg-amber-500/20 text-amber-400 border border-amber-500/30 text-xs">
              Only {stock} left!
            </span>
          )}
          {stock === 0 && (
            <span className="absolute top-3 right-3 badge bg-red-500/20 text-red-400 border border-red-500/30 text-xs">
              Out of stock
            </span>
          )}
          <span className="text-7xl select-none">{emoji}</span>
        </div>
      </Link>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5">
        <Link href={`/product/${id}`}>
          <h3 className="font-semibold text-white hover:text-primary-400 transition-colors line-clamp-1 mb-1">
            {name}
          </h3>
        </Link>
        <p className="text-slate-400 text-sm line-clamp-2 flex-1 mb-3">{description}</p>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mb-3">
          <div className="flex">
            {[1,2,3,4,5].map(s => (
              <Star
                key={s}
                className={`w-3.5 h-3.5 ${s <= Math.round(rating) ? 'fill-amber-400 text-amber-400' : 'text-slate-600'}`}
              />
            ))}
          </div>
          <span className="text-xs text-slate-400">{rating.toFixed(1)}</span>
        </div>

        {/* Price + CTA */}
        <div className="flex items-center justify-between gap-3 mt-auto">
          <span className="price-text text-xl">{formatPrice(price)}</span>
          <button
            onClick={() => addItem({ id, name, price, image: emoji, category })}
            disabled={stock === 0}
            className="btn-primary text-sm py-2 px-4 flex items-center gap-1.5 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <ShoppingCart className="w-4 h-4" />
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
