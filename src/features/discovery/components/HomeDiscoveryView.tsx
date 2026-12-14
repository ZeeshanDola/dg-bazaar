import { MapPin } from 'lucide-react';
import { useDirectory } from '../../../context/DirectoryContext';
import { ErrorBoundary } from '../../../shared/components/ErrorBoundary';
import { SafeImage } from '../../../shared/components/SafeImage';
import { CategoryFilterBar } from '../../search/components/CategoryFilterBar';
import { SearchBar } from '../../search/components/SearchBar';
import { FeaturedShopsGrid } from '../../shops/components/FeaturedShopsGrid';
import { useShops } from '../../shops/hooks/useShops';

const FEATURED_MARKETS = [
  { name: 'Saddar Bazaar', note: 'Heritage fabrics & bazaars' },
  { name: 'College Road', note: 'Boutiques & books' },
  { name: 'Traffic Chowk', note: 'Sohan halwa & dining' },
  { name: 'Jampur Road', note: 'Electronics & solar' },
];

export function HomeDiscoveryView() {
  const { selectedCategory, setSelectedCategory, runSearch } = useDirectory();
  const { filteredShops, categoryCounts } = useShops(selectedCategory);

  return (
    <main className="mx-auto max-w-6xl space-y-16 px-4 py-10 sm:px-6">
      {/* Hero Discovery Section */}
      <section aria-labelledby="hero-title" className="space-y-8">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 sm:p-10 lg:col-span-7">
            <div>
              <p className="text-xs font-medium text-[#0F5257]">
                Dera Ghazi Khan · Local Business Directory
              </p>

              <h1
                id="hero-title"
                className="mt-3 font-display text-3xl font-semibold leading-[1.12] tracking-tight text-slate-900 sm:text-5xl"
                style={{ textWrap: 'balance' }}
              >
                Discover trusted shops across Dera Ghazi Khan
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600">
                Browse neighborhood merchants, compare local products in PKR,
                check daily opening hours, and read community reviews from
                Saddar Bazaar to Jampur Road.
              </p>
            </div>

            <div className="mt-8 pt-2">
              <ErrorBoundary
                sectionName="Search Bar"
                fallbackMessage="Search bar currently unavailable."
              >
                <SearchBar />
              </ErrorBoundary>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100 lg:col-span-5">
            <div className="aspect-[16/10] h-full w-full lg:aspect-auto">
              <SafeImage
                src="/src/assets/images/hero_dg_bazaar_1796577464208.jpg"
                alt="Traditional covered bazaar arcade in Dera Ghazi Khan at golden hour"
                className="h-full w-full object-cover"
                fallbackTitle="DG Bazaar"
                fallbackSubtitle="Dera Ghazi Khan"
              />
            </div>
          </div>
        </div>

        {/* 4-column neighborhood quick strip below hero split */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {FEATURED_MARKETS.map((market) => (
            <button
              key={market.name}
              type="button"
              onClick={() => runSearch(market.name)}
              className="group flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 text-left transition-all duration-150 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5257]"
            >
              <MapPin
                className="mt-0.5 h-4 w-4 text-[#0F5257] shrink-0"
                aria-hidden="true"
              />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-slate-900 group-hover:text-[#0F5257]">
                  {market.name}
                </p>
                <p className="mt-0.5 truncate text-xs text-slate-500">
                  {market.note}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Featured Shops & Category Filter Section */}
      <section aria-labelledby="featured-shops-heading" className="space-y-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2
              id="featured-shops-heading"
              className="font-display text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl"
            >
              {selectedCategory === 'All'
                ? 'Featured Local Shops'
                : `${selectedCategory} in Dera Ghazi Khan`}
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Showing{' '}
              <span className="font-mono font-medium text-slate-900 tabular-nums">
                {filteredShops.length}
              </span>{' '}
              {filteredShops.length === 1 ? 'verified store' : 'verified stores'}
            </p>
          </div>

          <ErrorBoundary
            sectionName="Category Filters"
            fallbackMessage="Category filters currently unavailable."
          >
            <CategoryFilterBar
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              counts={categoryCounts}
            />
          </ErrorBoundary>
        </div>

        <ErrorBoundary
          sectionName="Featured Shops"
          fallbackMessage="Shop directory currently unavailable."
        >
          <FeaturedShopsGrid
            shops={filteredShops}
            selectedCategory={selectedCategory}
          />
        </ErrorBoundary>
      </section>
    </main>
  );
}
