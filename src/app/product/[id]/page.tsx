import { getDb } from '@/lib/db';
import type { Product } from '@/lib/db';
import { formatPrice } from '@/lib/utils';
import { notFound } from 'next/navigation';
import AddToCartButton from './AddToCartButton';
import { Star, Package, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

const EMOJI_MAP: Record<string, string> = {
  Laptops: '💻', Smartphones: '📱', Accessories: '🎧',
  Tablets: '📲', Cameras: '📷', Gaming: '🎮',
};

async function getProduct(id: string): Promise<Product | null> {
  try {
    const db = getDb();
    const result = await db.execute({ sql: 'SELECT * FROM products WHERE id = ?', args: [id] });
    if (result.rows.length === 0) return null;
    return result.rows[0] as unknown as Product;
  } catch { return null; }
}

async function getReviews(productId: string) {
  try {
    const db = getDb();
    const result = await db.execute({ sql: 'SELECT * FROM reviews WHERE product_id = ? ORDER BY created_at DESC', args: [productId] });
    return result.rows;
  } catch { return []; }
}

async function getRelated(category: string, excludeId: number): Promise<Product[]> {
  try {
    const db = getDb();
    const result = await db.execute({ sql: 'SELECT * FROM products WHERE category = ? AND id != ? LIMIT 4', args: [category, excludeId] });
    return result.rows as unknown as Product[];
  } catch { return []; }
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = await getProduct(id);
  if (!product) notFound();

  const reviews = await getReviews(id);
  const related = await getRelated(product.category, product.id);
  const emoji = product.image?.length <= 4 ? product.image : (EMOJI_MAP[product.category] || '📦');

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <Link href="/shop" className="inline-flex items-center gap-2 text-slate-400 hover:text-white mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Shop
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        {/* Image */}
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl h-80 lg:h-96 flex items-center justify-center border border-border">
          <span className="text-9xl">{emoji}</span>
        </div>

        {/* Details */}
        <div>
          <span className="badge bg-primary-500/20 text-primary-400 border border-primary-500/30 mb-4">{product.category}</span>
          <h1 className="text-3xl font-black font-display mb-4">{product.name}</h1>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-6">
            <div className="flex">
              {[1,2,3,4,5].map(s => (
                <Star key={s} className={`w-5 h-5 ${s <= Math.round(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-slate-600'}`} />
              ))}
            </div>
            <span className="text-slate-300 font-semibold">{product.rating.toFixed(1)}</span>
            <span className="text-slate-500 text-sm">({reviews.length} reviews)</span>
          </div>

          <p className="text-slate-300 leading-relaxed mb-8">{product.description}</p>

          {/* Price */}
          <div className="flex items-baseline gap-3 mb-6">
            <span className="price-text text-4xl">{formatPrice(product.price)}</span>
            <span className="text-slate-500 line-through text-lg">{formatPrice(product.price * 1.2)}</span>
            <span className="badge bg-green-500/20 text-green-400 border border-green-500/30">20% OFF</span>
          </div>

          {/* Stock */}
          <div className="flex items-center gap-2 mb-8 text-sm">
            <Package className="w-4 h-4 text-slate-400" />
            {product.stock > 0 ? (
              <span className="text-green-400">In Stock ({product.stock} units)</span>
            ) : (
              <span className="text-red-400">Out of Stock</span>
            )}
          </div>

          <AddToCartButton product={product} emoji={emoji} />

          {/* Guarantees */}
          <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-border">
            {[['🚚', 'Free Delivery', '₹999+'], ['🔒', 'Secure Pay', 'Encrypted'], ['↩️', '30-Day', 'Returns']].map(([ico, t, s]) => (
              <div key={t} className="text-center">
                <div className="text-2xl mb-1">{ico}</div>
                <div className="text-xs font-semibold">{t}</div>
                <div className="text-xs text-slate-500">{s}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Reviews */}
      {reviews.length > 0 && (
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-6">Customer <span className="gradient-text">Reviews</span></h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {reviews.map((r: any) => (
              <div key={r.id} className="card p-5">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold">{r.user_name}</span>
                  <div className="flex">
                    {[1,2,3,4,5].map(s => (
                      <Star key={s} className={`w-3.5 h-3.5 ${s <= r.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-600'}`} />
                    ))}
                  </div>
                </div>
                <p className="text-slate-400 text-sm">{r.review}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Related Products */}
      {related.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold mb-6">You May Also <span className="gradient-text">Like</span></h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {related.map((p) => {
              const em = p.image?.length <= 4 ? p.image : (EMOJI_MAP[p.category] || '📦');
              return (
                <Link key={p.id} href={`/product/${p.id}`} className="card p-4 group">
                  <div className="bg-slate-800 rounded-xl h-24 flex items-center justify-center mb-3 text-4xl">{em}</div>
                  <div className="font-semibold text-sm line-clamp-1 group-hover:text-primary-400 transition-colors">{p.name}</div>
                  <div className="price-text text-sm mt-1">{formatPrice(p.price)}</div>
                </Link>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
