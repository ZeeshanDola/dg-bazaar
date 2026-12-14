import { Store } from 'lucide-react';
import { useDirectory } from '../../../context/DirectoryContext';
import type { Shop, ShopCategory } from '../types';
import { ShopCard } from './ShopCard';

interface FeaturedShopsGridProps {
  shops: Shop[];
  selectedCategory: 'All' | ShopCategory;
}

export function FeaturedShopsGrid({
  shops,
  selectedCategory,
}: FeaturedShopsGridProps) {
  const { setSelectedCategory } = useDirectory();

  if (shops.length === 0) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white px-6 py-14 text-center">
        <div className="mx-auto flex max-w-sm flex-col items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-slate-100 text-slate-500">
            <Store className="h-5 w-5" aria-hidden="true" />
          </div>
          <p className="font-display text-lg font-semibold text-slate-900">
            No shops listed in {selectedCategory}
          </p>
          <p className="text-sm text-slate-600">
            Try viewing all categories across Dera Ghazi Khan.
          </p>
          <button
            type="button"
            onClick={() => setSelectedCategory('All')}
            className="mt-2 rounded-lg bg-[#0F5257] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#0B3F43] whitespace-nowrap shrink-0"
          >
            Show all shops
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {shops.map((shop) => (
        <ShopCard key={shop.id} shop={shop} />
      ))}
    </div>
  );
}
