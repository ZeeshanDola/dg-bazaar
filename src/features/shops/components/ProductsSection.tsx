import { useMemo, useState } from 'react';
import { Package, CheckCircle2, Clock } from 'lucide-react';
import type { Product, ShopCategory } from '../types';

interface ProductsSectionProps {
  products: Product[];
  category: ShopCategory;
}

type SortOrder = 'featured' | 'price-asc' | 'price-desc';

function formatPkr(amount: number): string {
  return `PKR ${amount.toLocaleString('en-PK')}`;
}

export function ProductsSection({ products, category }: ProductsSectionProps) {
  const [sortOrder, setSortOrder] = useState<SortOrder>('featured');
  const [inStockOnly, setInStockOnly] = useState(false);

  const visibleProducts = useMemo(() => {
    const filtered = inStockOnly
      ? products.filter((p) => p.inStock)
      : [...products];

    if (sortOrder === 'price-asc') {
      return filtered.sort((a, b) => a.pricePkr - b.pricePkr);
    }
    if (sortOrder === 'price-desc') {
      return filtered.sort((a, b) => b.pricePkr - a.pricePkr);
    }
    return filtered;
  }, [products, sortOrder, inStockOnly]);

  return (
    <section aria-labelledby="products-heading" className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2
            id="products-heading"
            className="font-display text-2xl font-semibold tracking-tight text-slate-900"
          >
            Products & Offerings
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Current catalog items and reference retail pricing in Pakistani Rupees.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setInStockOnly((prev) => !prev)}
            className={`rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              inStockOnly
                ? 'border-[#0F5257] bg-[#0F5257] text-white'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            {inStockOnly ? 'Showing in stock' : 'In stock only'}
          </button>

          <label className="sr-only" htmlFor="product-sort">
            Sort products
          </label>
          <select
            id="product-sort"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value as SortOrder)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 focus:border-[#0F5257] focus:outline-none"
          >
            <option value="featured">Recommended order</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {visibleProducts.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white px-6 py-10 text-center">
          <p className="text-sm text-slate-600">
            No items currently match the selected availability filter.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleProducts.map((product) => (
            <article
              key={product.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-sm"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-[#0F5257] shrink-0">
                    <Package className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 whitespace-nowrap shrink-0">
                    {product.inStock ? (
                      <>
                        <CheckCircle2
                          className="h-3.5 w-3.5 text-[#0F5257]"
                          aria-hidden="true"
                        />
                        <span>In stock</span>
                      </>
                    ) : (
                      <>
                        <Clock
                          className="h-3.5 w-3.5 text-amber-600"
                          aria-hidden="true"
                        />
                        <span>Made to order</span>
                      </>
                    )}
                  </span>
                </div>

                <p className="mt-4 text-xs font-medium text-slate-500">
                  {product.materialOrSpec ?? category}
                </p>

                <h3 className="mt-1 text-base font-semibold leading-snug text-slate-900">
                  {product.name}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {product.description}
                </p>
              </div>

              <div className="mt-5 flex items-baseline justify-between border-t border-slate-100 pt-3.5">
                <span className="font-mono text-base font-semibold text-slate-900 tabular-nums">
                  {formatPkr(product.pricePkr)}
                </span>
                {product.unit && (
                  <span className="text-xs text-slate-500">{product.unit}</span>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
