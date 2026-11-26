import { getDb } from '@/lib/db';
import { formatPrice } from '@/lib/utils';

export const dynamic = 'force-dynamic';

async function getStats() {
  try {
    const db = getDb();
    const [products, users, orders] = await Promise.all([
      db.execute('SELECT COUNT(*) as count FROM products'),
      db.execute('SELECT COUNT(*) as count FROM users'),
      db.execute('SELECT COUNT(*) as count, SUM(total) as revenue FROM orders'),
    ]);
    return {
      products: (products.rows[0] as any).count,
      users: (users.rows[0] as any).count,
      orders: (orders.rows[0] as any).count,
      revenue: (orders.rows[0] as any).revenue || 0,
    };
  } catch { return { products: 0, users: 0, orders: 0, revenue: 0 }; }
}

async function getRecentOrders() {
  try {
    const db = getDb();
    const result = await db.execute('SELECT o.*, u.username FROM orders o LEFT JOIN users u ON o.user_id = u.id ORDER BY o.created_at DESC LIMIT 10');
    return result.rows;
  } catch { return []; }
}

async function getAllProducts() {
  try {
    const db = getDb();
    const result = await db.execute('SELECT * FROM products ORDER BY id');
    return result.rows;
  } catch { return []; }
}

export default async function AdminPage() {
  const [stats, orders, products] = await Promise.all([getStats(), getRecentOrders(), getAllProducts()]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="section-title">Admin <span className="gradient-text">Dashboard</span></h1>
        <p className="text-slate-400">QWERTY SHOPPING — Store Management</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {[
          { label: 'Total Products', value: stats.products, icon: '📦', color: 'from-blue-500 to-cyan-500' },
          { label: 'Total Users', value: stats.users, icon: '👥', color: 'from-purple-500 to-pink-500' },
          { label: 'Total Orders', value: stats.orders, icon: '🛒', color: 'from-orange-500 to-amber-500' },
          { label: 'Revenue', value: formatPrice(Number(stats.revenue)), icon: '💰', color: 'from-green-500 to-emerald-500' },
        ].map(s => (
          <div key={s.label} className="card p-6">
            <div className="text-3xl mb-3">{s.icon}</div>
            <div className={`text-2xl font-black bg-gradient-to-r ${s.color} bg-clip-text text-transparent`}>{s.value}</div>
            <div className="text-slate-400 text-sm mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Orders */}
        <div>
          <h2 className="text-xl font-bold mb-4">Recent <span className="gradient-text">Orders</span></h2>
          <div className="card overflow-hidden">
            {orders.length === 0 ? (
              <div className="p-8 text-center text-slate-400">No orders yet</div>
            ) : (
              <table className="w-full text-sm">
                <thead className="border-b border-border">
                  <tr className="text-left text-slate-400 text-xs uppercase tracking-wider">
                    <th className="px-4 py-3">Order</th>
                    <th className="px-4 py-3">User</th>
                    <th className="px-4 py-3">Total</th>
                    <th className="px-4 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {orders.map((o: any) => (
                    <tr key={o.id} className="hover:bg-white/2.5 transition-colors">
                      <td className="px-4 py-3 font-mono text-xs text-slate-400">#{String(o.id).padStart(5,'0')}</td>
                      <td className="px-4 py-3 font-medium">{o.username || 'Guest'}</td>
                      <td className="px-4 py-3 price-text font-semibold">{formatPrice(o.total)}</td>
                      <td className="px-4 py-3">
                        <span className={`badge text-xs ${o.status === 'delivered' ? 'bg-green-500/10 text-green-400 border border-green-500/30' : o.status === 'shipped' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/30' : 'bg-amber-500/10 text-amber-400 border border-amber-500/30'}`}>
                          {o.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

        {/* Products */}
        <div>
          <h2 className="text-xl font-bold mb-4">Products <span className="gradient-text">Inventory</span></h2>
          <div className="card overflow-hidden">
            <table className="w-full text-sm">
              <thead className="border-b border-border">
                <tr className="text-left text-slate-400 text-xs uppercase tracking-wider">
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Price</th>
                  <th className="px-4 py-3">Stock</th>
                  <th className="px-4 py-3">Rating</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {(products as any[]).map(p => (
                  <tr key={p.id} className="hover:bg-white/2.5 transition-colors">
                    <td className="px-4 py-3">
                      <div className="font-medium line-clamp-1">{p.name}</div>
                      <div className="text-xs text-slate-500">{p.category}</div>
                    </td>
                    <td className="px-4 py-3 price-text font-semibold text-sm">{formatPrice(p.price)}</td>
                    <td className="px-4 py-3">
                      <span className={`badge text-xs ${p.stock > 10 ? 'bg-green-500/10 text-green-400 border border-green-500/30' : p.stock > 0 ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30' : 'bg-red-500/10 text-red-400 border border-red-500/30'}`}>
                        {p.stock}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-amber-400">⭐ {p.rating}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
