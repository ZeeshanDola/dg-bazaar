import { Store } from 'lucide-react';
import { useDirectory } from '../../../context/DirectoryContext';
import { ErrorBoundary } from '../../../shared/components/ErrorBoundary';
import { useShopById } from '../hooks/useShops';
import { LocationTimingsSection } from './LocationTimingsSection';
import { ProductsSection } from './ProductsSection';
import { RatingsSection } from './RatingsSection';
import { ShopHeader } from './ShopHeader';

export function ShopDetailView() {
  const { selectedShopId, goHome } = useDirectory();
  const shop = useShopById(selectedShopId);

  if (!shop) {
    return (
      <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="rounded-xl border border-slate-200 bg-white px-6 py-16 text-center">
          <div className="mx-auto flex max-w-md flex-col items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-500">
              <Store className="h-6 w-6" aria-hidden="true" />
            </div>
            <h1 className="font-display text-2xl font-semibold text-slate-900">
              Shop not found
            </h1>
            <p className="text-sm text-slate-600">
              This listing may have moved or is no longer available in the directory.
            </p>
            <button
              type="button"
              onClick={() => goHome('All')}
              className="mt-2 rounded-lg bg-[#0F5257] px-5 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#0B3F43] whitespace-nowrap shrink-0"
            >
              Return to DG Bazaar
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-6xl space-y-12 px-4 py-10 sm:px-6">
      {/* Isolated Header Section */}
      <ErrorBoundary
        sectionName="Shop Header"
        fallbackMessage="Shop summary currently unavailable."
      >
        <ShopHeader shop={shop} />
      </ErrorBoundary>

      {/* Isolated Products Grid Section */}
      <ErrorBoundary
        sectionName="Products"
        fallbackMessage="Products currently unavailable."
      >
        <ProductsSection products={shop.products} category={shop.category} />
      </ErrorBoundary>

      {/* Isolated Ratings & Reviews Section */}
      <ErrorBoundary
        sectionName="Ratings"
        fallbackMessage="Ratings currently unavailable."
      >
        <RatingsSection
          shopId={shop.id}
          rating={shop.rating}
          reviewCount={shop.reviewCount}
          reviews={shop.reviews}
        />
      </ErrorBoundary>

      {/* Isolated Location & Timings Section */}
      <ErrorBoundary
        sectionName="Location & Timings"
        fallbackMessage="Location & timings currently unavailable."
      >
        <LocationTimingsSection shop={shop} />
      </ErrorBoundary>
    </main>
  );
}
