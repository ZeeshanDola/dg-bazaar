import { ArrowLeft, SearchX } from 'lucide-react';
import { useDirectory } from '../../../context/DirectoryContext';
import { ErrorBoundary } from '../../../shared/components/ErrorBoundary';
import { ShopCard } from '../../shops/components/ShopCard';
import { useShops } from '../../shops/hooks/useShops';
import { useSearch } from '../hooks/useSearch';
import { CategoryFilterBar } from './CategoryFilterBar';
import { SearchBar } from './SearchBar';

export function SearchResultsView() {
  const {
    searchQuery,
    selectedCategory,
    runSearch,
    setSelectedCategory,
    goHome,
  } = useDirectory();

  const { categoryCounts } = useShops('All');
  const { results, totalCount } = useSearch(searchQuery, selectedCategory);

  const handleResetFilters = () => {
    runSearch('', 'All');
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-8 flex flex-col gap-6 border-b border-slate-200 pb-8">
        <div>
          <button
            type="button"
            onClick={() => goHome('All')}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 transition-colors hover:text-[#0F5257] whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Discovery
          </button>

          <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            {searchQuery
              ? `Results for "${searchQuery}"`
              : 'Browse Dera Ghazi Khan Shops'}
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            <span className="font-mono font-medium text-slate-900 tabular-nums">
              {totalCount}
            </span>{' '}
            {totalCount === 1 ? 'local shop matched' : 'local shops matched'}
            {selectedCategory !== 'All' ? ` in ${selectedCategory}` : ' across all categories'}
          </p>
        </div>

        <ErrorBoundary
          sectionName="Search Controls"
          fallbackMessage="Search controls currently unavailable."
        >
          <div className="space-y-4">
            <SearchBar
              initialQuery={searchQuery}
              showSuggestions={false}
              onSearchSubmit={(nextQuery) => runSearch(nextQuery, selectedCategory)}
            />
            <CategoryFilterBar
              selectedCategory={selectedCategory}
              onSelectCategory={(cat) => runSearch(searchQuery, cat)}
              counts={categoryCounts}
            />
          </div>
        </ErrorBoundary>
      </div>

      <ErrorBoundary
        sectionName="Search Results"
        fallbackMessage="Search results currently unavailable."
      >
        {results.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white px-6 py-16 text-center">
            <div className="mx-auto flex max-w-md flex-col items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-500">
                <SearchX className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="font-display text-xl font-semibold text-slate-900">
                No matching shops or products found
              </h2>
              <p className="text-sm leading-relaxed text-slate-600">
                We couldn’t find a match for{' '}
                {searchQuery ? `"${searchQuery}"` : 'your current filter'} in{' '}
                {selectedCategory === 'All' ? 'any category' : selectedCategory}.
                Try searching for a broader product term like "Halwa", "Cotton", or "Solar".
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-2 rounded-lg bg-[#0F5257] px-5 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#0B3F43] whitespace-nowrap shrink-0"
              >
                Reset search & filters
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {results.map(({ shop, matchedProducts }) => (
              <ShopCard
                key={shop.id}
                shop={shop}
                matchedProducts={matchedProducts}
              />
            ))}
          </div>
        )}

        {results.length > 0 && selectedCategory !== 'All' && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setSelectedCategory('All')}
              className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
            >
              Show matches across all categories
            </button>
          </div>
        )}
      </ErrorBoundary>
    </main>
  );
}
