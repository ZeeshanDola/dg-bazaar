import { ArrowLeft, MapPin, Phone, Star } from 'lucide-react';
import { useDirectory } from '../../../context/DirectoryContext';
import { SafeImage } from '../../../shared/components/SafeImage';
import type { Shop } from '../types';
import { ShopVisual } from './ShopVisual';

interface ShopHeaderProps {
  shop: Shop;
}

export function ShopHeader({ shop }: ShopHeaderProps) {
  const { goHome } = useDirectory();

  return (
    <section
      aria-labelledby="shop-detail-title"
      className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8"
    >
      <button
        type="button"
        onClick={() => goHome('All')}
        className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 transition-colors hover:text-[#0F5257] whitespace-nowrap shrink-0"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        All Dera Ghazi Khan Shops
      </button>

      <div className="mt-6 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            {/* Zero-pill unboxed metadata */}
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-500">
              <span className="text-[#0F5257]">{shop.category}</span>
              <span aria-hidden="true">·</span>
              <span>{shop.neighborhood}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">
                Est. {shop.establishedYear}
              </span>
            </div>

            <h1
              id="shop-detail-title"
              className="mt-3 font-display text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              {shop.name}
            </h1>

            <div className="mt-3 flex flex-wrap items-center gap-4">
              <div className="inline-flex items-center gap-1.5">
                <Star
                  className="h-4 w-4 fill-amber-500 text-amber-500"
                  aria-hidden="true"
                />
                <span className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
                  {shop.rating.toFixed(1)}
                </span>
                <span className="text-sm text-slate-500 tabular-nums">
                  ({shop.reviewCount} reviews)
                </span>
              </div>
              <span className="text-slate-300" aria-hidden="true">
                |
              </span>
              <span className="text-sm text-slate-600">
                {shop.products.length} listed items
              </span>
            </div>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600">
              {shop.description}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 border-t border-slate-100 pt-5 sm:grid-cols-2">
            <div className="flex items-start gap-2.5">
              <MapPin
                className="mt-0.5 h-4 w-4 text-[#0F5257] shrink-0"
                aria-hidden="true"
              />
              <div>
                <p className="text-xs font-medium text-slate-500">Address</p>
                <p className="mt-0.5 text-sm text-slate-800">{shop.address}</p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Phone
                className="mt-0.5 h-4 w-4 text-[#0F5257] shrink-0"
                aria-hidden="true"
              />
              <div>
                <p className="text-xs font-medium text-slate-500">Telephone</p>
                <p className="mt-0.5 font-mono text-sm text-slate-800 tabular-nums">
                  {shop.phone}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100 lg:col-span-5">
          <div className="aspect-[4/3] h-full w-full lg:aspect-auto">
            <SafeImage
              src={shop.imageUrl}
              alt={`${shop.name} interior in ${shop.neighborhood}`}
              className="h-full w-full object-cover"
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
        </div>
      </div>
    </section>
  );
}
