import { useState } from 'react';
import { Menu, Search, X } from 'lucide-react';
import { useDirectory } from '../../context/DirectoryContext';
import type { ShopCategory } from '../../features/shops/types';

const NAV_ITEMS: Array<{ label: string; category: 'All' | ShopCategory }> = [
  { label: 'Discover', category: 'All' },
  { label: 'Clothing', category: 'Clothing' },
  { label: 'Food', category: 'Food' },
  { label: 'Electronics', category: 'Electronics' },
  { label: 'Household', category: 'Household' },
];

export function Navbar() {
  const { view, selectedCategory, goHome, runSearch } = useDirectory();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleCategoryNav = (category: 'All' | ShopCategory) => {
    setMobileMenuOpen(false);
    goHome(category);
  };

  const handleSearchAction = () => {
    setMobileMenuOpen(false);
    runSearch('', 'All');
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => handleCategoryNav('All')}
          className="font-display text-xl font-semibold tracking-tight text-slate-900 transition-colors hover:text-[#0F5257] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F5257] whitespace-nowrap shrink-0"
        >
          DG Bazaar
        </button>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav
          aria-label="Primary categories"
          className="hidden items-center gap-6 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              view === 'home' && selectedCategory === item.category;

            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleCategoryNav(item.category)}
                className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F5257] ${
                  isActive
                    ? 'text-[#0F5257]'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[15px] h-0.5 bg-[#0F5257]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleSearchAction}
            className="hidden items-center gap-2 rounded-lg bg-[#0F5257] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#0B3F43] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5257] md:inline-flex whitespace-nowrap shrink-0"
          >
            <Search className="h-3.5 w-3.5" aria-hidden="true" />
            Search Directory
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
          <nav aria-label="Mobile categories" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive =
                view === 'home' && selectedCategory === item.category;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleCategoryNav(item.category)}
                  className={`flex min-h-[44px] items-center rounded-lg px-3 text-left text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#0F5257]/10 text-[#0F5257]'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={handleSearchAction}
              className="mt-2 flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#0F5257] px-4 text-sm font-medium text-white"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
              Search Directory
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
