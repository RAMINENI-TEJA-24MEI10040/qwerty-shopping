export function formatPrice(price: number): string {
  return `₹${price.toLocaleString('en-IN', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })}`;
}

export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}

export function truncate(str: string, length: number): string {
  if (str.length <= length) return str;
  return str.slice(0, length) + '…';
}

export function getStars(rating: number): string {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(empty);
}

export const CATEGORIES = [
  { name: 'Laptops', icon: '💻', color: 'from-blue-500 to-cyan-500' },
  { name: 'Smartphones', icon: '📱', color: 'from-purple-500 to-pink-500' },
  { name: 'Accessories', icon: '🎧', color: 'from-green-500 to-emerald-500' },
  { name: 'Tablets', icon: '📲', color: 'from-orange-500 to-amber-500' },
  { name: 'Cameras', icon: '📷', color: 'from-red-500 to-rose-500' },
  { name: 'Gaming', icon: '🎮', color: 'from-indigo-500 to-violet-500' },
];

export const PRODUCT_EMOJIS: Record<string, string> = {
  Laptops: '💻',
  Smartphones: '📱',
  Accessories: '🎧',
  Tablets: '📲',
  Cameras: '📷',
  Gaming: '🎮',
};
