import { getDb } from '@/lib/db';
import type { Product } from '@/lib/db';
import ProductCard from '@/components/ProductCard';
import Link from 'next/link';
import { ArrowRight, ShieldCheck, Truck, RefreshCw, Star } from 'lucide-react';

export const dynamic = 'force-dynamic';

async function getFeaturedProducts(): Promise<Product[]> {
  try {
    const db = getDb();
    const result = await db.execute('SELECT * FROM products ORDER BY rating DESC LIMIT 8');
    return result.rows as unknown as Product[];
  } catch {
    return [];
  }
}

const CATEGORIES = [
  { name: 'Laptops', icon: '💻', desc: 'Powerhouse machines', gradient: 'cat-gradient-0' },
  { name: 'Smartphones', icon: '📱', desc: 'Stay connected', gradient: 'cat-gradient-1' },
  { name: 'Accessories', icon: '🎧', desc: 'Enhance your setup', gradient: 'cat-gradient-2' },
  { name: 'Tablets', icon: '📲', desc: 'Work anywhere', gradient: 'cat-gradient-3' },
  { name: 'Cameras', icon: '📷', desc: 'Capture moments', gradient: 'cat-gradient-4' },
  { name: 'Gaming', icon: '🎮', desc: 'Level up', gradient: 'cat-gradient-5' },
];

const FEATURES = [
  { icon: <Truck className="w-6 h-6" />, title: 'Free Delivery', desc: 'On orders above ₹999' },
  { icon: <ShieldCheck className="w-6 h-6" />, title: 'Secure Payment', desc: '100% encrypted checkout' },
  { icon: <RefreshCw className="w-6 h-6" />, title: '30-Day Returns', desc: 'No questions asked' },
  { icon: <Star className="w-6 h-6" />, title: '4.8★ Rated', desc: 'Trusted by 50,000+ customers' },
];

export default async function HomePage() {
  const products = await getFeaturedProducts();

  return (
    <>
      {/* ── HERO ── */}
      <section className="relative overflow-hidden bg-hero-gradient min-h-[90vh] flex items-center">
        <div className="hero-glow top-0 left-1/4" />
        <div className="hero-glow bottom-0 right-1/4" style={{ animationDelay: '3s' }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 w-full">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/30 text-primary-400 text-sm font-semibold mb-6 animate-slide-up">
              <span className="w-2 h-2 bg-primary-500 rounded-full animate-pulse" />
              NEW ARRIVALS 2026 — UP TO 40% OFF
            </div>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-black font-display leading-none mb-6 animate-slide-up">
              NEXT-GEN<br />
              <span className="gradient-text">ELECTRONICS.</span>
            </h1>
            <p className="text-slate-300 text-xl mb-10 leading-relaxed max-w-xl animate-slide-up">
              Premium laptops, phones, accessories and more. Curated for performance. Priced for everyone.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/shop" className="btn-primary text-lg py-3 px-8 flex items-center gap-2 group">
                Shop Now
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="/shop?category=Laptops" className="btn-outline text-lg py-3 px-8">
                View Laptops
              </Link>
            </div>
            {/* Stats */}
            <div className="flex flex-wrap gap-8 mt-16 pt-8 border-t border-border">
              {[['50K+', 'Happy Customers'], ['1200+', 'Products'], ['4.8★', 'Avg Rating'], ['24/7', 'Support']].map(([v, l]) => (
                <div key={l}>
                  <div className="text-2xl font-black gradient-text">{v}</div>
                  <div className="text-slate-500 text-sm">{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
        {/* Decorative grid */}
        <div className="absolute right-0 top-0 h-full w-1/3 opacity-5 hidden lg:block">
          <div className="grid grid-cols-6 gap-4 h-full p-8">
            {Array.from({ length: 60 }).map((_, i) => (
              <div key={i} className="bg-primary-500 rounded" style={{ opacity: Math.random() * 0.8 + 0.2 }} />
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES STRIP ── */}
      <section className="border-y border-border bg-card/50">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {FEATURES.map(f => (
              <div key={f.title} className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-primary-500/10 text-primary-400">{f.icon}</div>
                <div>
                  <div className="font-semibold text-sm">{f.title}</div>
                  <div className="text-slate-400 text-xs">{f.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CATEGORIES ── */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="section-title">SHOP BY <span className="gradient-text">CATEGORY</span></h2>
            <p className="text-slate-400">Find exactly what you need.</p>
          </div>
          <Link href="/shop" className="btn-outline text-sm py-2 px-5 hidden sm:block">View All</Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {CATEGORIES.map((cat, i) => (
            <Link
              key={cat.name}
              href={`/shop?category=${cat.name}`}
              className={`${cat.gradient} border rounded-2xl p-5 text-center hover:scale-105 transition-all duration-300 hover:shadow-lg group`}
            >
              <span className="text-4xl mb-3 block group-hover:scale-110 transition-transform">{cat.icon}</span>
              <div className="font-semibold text-sm">{cat.name}</div>
              <div className="text-slate-400 text-xs mt-1">{cat.desc}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── FEATURED PRODUCTS ── */}
      <section className="max-w-7xl mx-auto px-4 pb-20">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="section-title">TRENDING <span className="gradient-text">NOW</span></h2>
            <p className="text-slate-400">Most loved by our community.</p>
          </div>
          <Link href="/shop" className="btn-outline text-sm py-2 px-5 hidden sm:block flex items-center gap-2">
            View All <ArrowRight className="w-4 h-4 inline" />
          </Link>
        </div>

        {products.length === 0 ? (
          <div className="text-center py-20 text-slate-500">
            <div className="text-5xl mb-4">📦</div>
            <p>No products yet. Run the seed script to populate the database.</p>
            <code className="mt-4 block text-sm bg-card border border-border rounded-xl px-4 py-2 w-fit mx-auto">
              npm run db:seed
            </code>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map(p => (
              <ProductCard key={p.id} {...p} />
            ))}
          </div>
        )}
      </section>

      {/* ── CTA BANNER ── */}
      <section className="max-w-7xl mx-auto px-4 pb-20">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary-700 via-primary-600 to-purple-600 p-12 text-center">
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-black font-display mb-4">
              🎉 MEGA SALE — UP TO 40% OFF
            </h2>
            <p className="text-primary-100 text-lg mb-8">Limited time offers on top electronics. Don&apos;t miss out!</p>
            <Link href="/shop" className="inline-block bg-white text-primary-700 font-bold py-3 px-10 rounded-xl hover:scale-105 transition-transform">
              Shop the Sale →
            </Link>
          </div>
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-4 right-10 text-9xl">💻</div>
            <div className="absolute bottom-4 left-10 text-9xl">📱</div>
          </div>
        </div>
      </section>
    </>
  );
}
