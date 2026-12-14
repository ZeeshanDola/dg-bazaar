import { ArrowUpRight, MapPin, Star } from 'lucide-react';
import { useDirectory } from '../../../context/DirectoryContext';
import { SafeImage } from '../../../shared/components/SafeImage';
import type { Product, Shop } from '../types';
import { ShopVisual } from './ShopVisual';

interface ShopCardProps {
  shop: Shop;
  matchedProducts?: Product[];
}

function getTodayScheduleLabel(shop: Shop): string {
  const days = [
    'Sunday',
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
  ];
  const todayName = days[new Date().getDay()];
  const today = shop.hours.find((h) => h.day === todayName);
  if (!today) return 'Hours available';
  if (today.isClosed) return 'Closed today';
  return `${today.open} – ${today.close}`;
}

export function ShopCard({ shop, matchedProducts = [] }: ShopCardProps) {
  const { openShop } = useDirectory();
  const todayHours = getTodayScheduleLabel(shop);

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md">
      <button
        type="button"
        onClick={() => openShop(shop.id)}
        className="flex h-full flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5257]"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
          <SafeImage
            src={shop.imageUrl}
            alt={`${shop.name} storefront in ${shop.neighborhood}, Dera Ghazi Khan`}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            fallbackSlot={
              <ShopVisual
                name={shop.name}
                category={shop.category}
                neighborhood={shop.neighborhood}
                establishedYear={shop.establishedYear}
              />
            }
          />
        </div>

        <div className="flex flex-1 flex-col justify-between p-5">
          <div>
            {/* Unboxed metadata with typographic separator */}
            <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
              <span className="truncate font-medium text-[#0F5257]">
                {shop.category} · {shop.neighborhood}
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-slate-800 tabular-nums shrink-0">
                <Star
                  className="h-3.5 w-3.5 fill-amber-500 text-amber-500"
                  aria-hidden="true"
                />
                {shop.rating.toFixed(1)}
                <span className="text-slate-400">({shop.reviewCount})</span>
              </span>
            </div>

            <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-slate-900 group-hover:text-[#0F5257]">
              {shop.name}
            </h3>

            <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-slate-600">
              {shop.tagline}
            </p>

            {/* Matched products note when rendered on Search Results */}
            {matchedProducts.length > 0 && (
              <div className="mt-3 border-t border-slate-100 pt-3">
                <p className="text-xs font-medium text-slate-500">
                  Matching items:{' '}
                  <span className="text-slate-800">
                    {matchedProducts
                      .slice(0, 2)
                      .map((p) => p.name)
                      .join(', ')}
                    {matchedProducts.length > 2
                      ? ` +${matchedProducts.length - 2} more`
                      : ''}
                  </span>
                </p>
              </div>
            )}
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3.5 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1.5 truncate">
              <MapPin className="h-3.5 w-3.5 text-slate-400 shrink-0" aria-hidden="true" />
              <span className="truncate font-mono tabular-nums">{todayHours}</span>
            </span>
            <span className="inline-flex items-center gap-1 font-medium text-[#0F5257] whitespace-nowrap shrink-0">
              View shop
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </span>
          </div>
        </div>
      </button>
    </article>
  );
}
