import { getDb } from '@/lib/db';
import type { Product } from '@/lib/db';
import ProductCard from '@/components/ProductCard';
import Link from 'next/link';

const CATEGORIES = ['Laptops', 'Smartphones', 'Accessories', 'Tablets', 'Cameras'];

async function getProducts(category?: string, search?: string): Promise<Product[]> {
  try {
    const db = getDb();
    let sql = 'SELECT * FROM products WHERE 1=1';
    const args: string[] = [];
    if (category) { sql += ' AND category = ?'; args.push(category); }
    if (search) { sql += ' AND (name LIKE ? OR description LIKE ?)'; args.push(`%${search}%`, `%${search}%`); }
    sql += ' ORDER BY rating DESC';
    const result = await db.execute({ sql, args });
    return result.rows as unknown as Product[];
  } catch {
    return [];
  }
}

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; search?: string; sort?: string }>;
}) {
  const params = await searchParams;
  const { category, search } = params;
  let products = await getProducts(category, search);

  // Client-side sort (server for now)
  const sort = params.sort;
  if (sort === 'price-asc') products = [...products].sort((a, b) => a.price - b.price);
  else if (sort === 'price-desc') products = [...products].sort((a, b) => b.price - a.price);
  else if (sort === 'rating') products = [...products].sort((a, b) => b.rating - a.rating);

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      {/* Header */}
      <div className="mb-8">
        <h1 className="section-title">
          {category ? <><span className="gradient-text">{category}</span></> : <>ALL <span className="gradient-text">PRODUCTS</span></>}
        </h1>
        <p className="text-slate-400">{products.length} products found{search ? ` for "${search}"` : ''}</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar filters */}
        <aside className="lg:w-56 shrink-0">
          <div className="card p-5 sticky top-24">
            <h3 className="font-semibold text-sm uppercase tracking-wider text-slate-400 mb-4">Categories</h3>
            <div className="space-y-1">
              <Link
                href="/shop"
                className={`block px-3 py-2 rounded-lg text-sm transition-colors ${!category ? 'bg-primary-500/20 text-primary-400 font-semibold' : 'text-slate-300 hover:bg-white/5 hover:text-white'}`}
              >
                All Products
              </Link>
              {CATEGORIES.map(cat => (
                <Link
                  key={cat}
                  href={`/shop?category=${cat}`}
                  className={`block px-3 py-2 rounded-lg text-sm transition-colors ${category === cat ? 'bg-primary-500/20 text-primary-400 font-semibold' : 'text-slate-300 hover:bg-white/5 hover:text-white'}`}
                >
                  {cat}
                </Link>
              ))}
            </div>

            <div className="mt-6 pt-6 border-t border-border">
              <h3 className="font-semibold text-sm uppercase tracking-wider text-slate-400 mb-4">Sort By</h3>
              <div className="space-y-1">
                {[
                  { label: 'Top Rated', value: '' },
                  { label: 'Price: Low → High', value: 'price-asc' },
                  { label: 'Price: High → Low', value: 'price-desc' },
                ].map(s => {
                  const qs = new URLSearchParams();
                  if (category) qs.set('category', category);
                  if (search) qs.set('search', search);
                  if (s.value) qs.set('sort', s.value);
                  return (
                    <Link
                      key={s.value}
                      href={`/shop?${qs.toString()}`}
                      className={`block px-3 py-2 rounded-lg text-sm transition-colors ${sort === s.value || (!sort && !s.value) ? 'bg-primary-500/20 text-primary-400 font-semibold' : 'text-slate-300 hover:bg-white/5 hover:text-white'}`}
                    >
                      {s.label}
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </aside>

        {/* Search bar + Grid */}
        <div className="flex-1">
          {/* Search */}
          <form className="mb-6" action="/shop" method="GET">
            {category && <input type="hidden" name="category" value={category} />}
            <div className="flex gap-3">
              <input
                name="search"
                defaultValue={search}
                placeholder="Search products..."
                className="input flex-1"
              />
              <button type="submit" className="btn-primary px-6">Search</button>
            </div>
          </form>

          {products.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold mb-2">No products found</h3>
              <p className="text-slate-400">Try a different search or category.</p>
              <Link href="/shop" className="btn-primary mt-6 inline-block">Clear filters</Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {products.map(p => <ProductCard key={p.id} {...p} />)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
