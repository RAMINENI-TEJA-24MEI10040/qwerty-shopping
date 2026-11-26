import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-card border-t border-border mt-20">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center text-white font-black text-sm">Q</div>
              <span className="font-display font-bold text-xl gradient-text">QWERTY SHOP</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Premium electronics for every lifestyle. Quality you can trust, prices you&apos;ll love.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Shop</h4>
            <ul className="space-y-2.5">
              {['Laptops', 'Smartphones', 'Accessories', 'Tablets', 'Cameras'].map(cat => (
                <li key={cat}>
                  <Link href={`/shop?category=${cat}`} className="text-slate-400 hover:text-white text-sm transition-colors">
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Account */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Account</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'Sign In', href: '/login' },
                { label: 'Create Account', href: '/register' },
                { label: 'My Orders', href: '/orders' },
                { label: 'Cart', href: '/cart' },
              ].map(l => (
                <li key={l.href}>
                  <Link href={l.href} className="text-slate-400 hover:text-white text-sm transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Contact</h4>
            <ul className="space-y-2.5 text-slate-400 text-sm">
              <li>📧 support@qwerty.shop</li>
              <li>📞 +91 98765 43210</li>
              <li>📍 Chennai, Tamil Nadu</li>
              <li className="pt-2">
                <span className="badge bg-primary-500/10 text-primary-500 border border-primary-500/30">🚚 Free delivery ₹999+</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">© 2026 QWERTY SHOPPING. All rights reserved.</p>
          <div className="flex items-center gap-4 text-slate-500 text-sm">
            <span>🔒 Secure payments</span>
            <span>↩️ 30-day returns</span>
            <span>⭐ 4.8/5 rating</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
