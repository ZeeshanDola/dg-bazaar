import type { ShopCategory } from '../../shops/types';
import { SHOP_CATEGORIES } from '../data/categories';

interface CategoryFilterBarProps {
  selectedCategory: 'All' | ShopCategory;
  onSelectCategory: (category: 'All' | ShopCategory) => void;
  counts?: Record<'All' | ShopCategory, number>;
}

export function CategoryFilterBar({
  selectedCategory,
  onSelectCategory,
  counts,
}: CategoryFilterBarProps) {
  return (
    <div
      role="tablist"
      aria-label="Filter shops by category"
      className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-100/80 p-1.5"
    >
      {SHOP_CATEGORIES.map((category) => {
        const isActive = selectedCategory === category.id;
        const count = counts?.[category.id];

        return (
          <button
            key={category.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelectCategory(category.id)}
            className={`inline-flex min-h-[38px] items-center gap-2 rounded-lg px-3.5 py-1.5 text-xs font-medium transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5257] ${
              isActive
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:bg-white/60 hover:text-slate-900'
            }`}
          >
            <span>{category.label}</span>
            {typeof count === 'number' && (
              <span
                className={`font-mono text-[11px] tabular-nums ${
                  isActive ? 'text-[#0F5257]' : 'text-slate-400'
                }`}
              >
                {count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
