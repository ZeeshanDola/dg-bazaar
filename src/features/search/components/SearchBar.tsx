import { useEffect, useState, type FormEvent } from 'react';
import { Search, X } from 'lucide-react';
import { useDirectory } from '../../../context/DirectoryContext';
import { POPULAR_SEARCH_TERMS } from '../data/categories';

interface SearchBarProps {
  initialQuery?: string;
  placeholder?: string;
  showSuggestions?: boolean;
  onSearchSubmit?: (query: string) => void;
}

export function SearchBar({
  initialQuery = '',
  placeholder = 'Search by shop name, product, or market (e.g. Sohan Halwa, Khaddar)...',
  showSuggestions = true,
  onSearchSubmit,
}: SearchBarProps) {
  const { runSearch, selectedCategory } = useDirectory();
  const [inputValue, setInputValue] = useState(initialQuery);

  useEffect(() => {
    setInputValue(initialQuery);
  }, [initialQuery]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (onSearchSubmit) {
      onSearchSubmit(inputValue);
    } else {
      runSearch(inputValue, selectedCategory);
    }
  };

  const handleClear = () => {
    setInputValue('');
    if (onSearchSubmit) {
      onSearchSubmit('');
    }
  };

  const handleQuickTerm = (term: string) => {
    setInputValue(term);
    if (onSearchSubmit) {
      onSearchSubmit(term);
    } else {
      runSearch(term, 'All');
    }
  };

  return (
    <div className="w-full">
      <form
        onSubmit={handleSubmit}
        role="search"
        aria-label="Search DG Bazaar shops and products"
        className="flex flex-col gap-2.5 sm:flex-row sm:items-center"
      >
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder={placeholder}
            aria-label="Search by shop name or product"
            className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-10 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#0F5257] focus:outline-none focus:ring-2 focus:ring-[#0F5257]/15"
          />
          {inputValue && (
            <button
              type="button"
              onClick={handleClear}
              aria-label="Clear search query"
              className="absolute right-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <button
          type="submit"
          className="h-12 rounded-xl bg-[#0F5257] px-6 text-sm font-medium text-white transition-colors hover:bg-[#0B3F43] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5257] whitespace-nowrap shrink-0"
        >
          Search
        </button>
      </form>

      {showSuggestions && (
        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-slate-500">
          <span>Popular searches:</span>
          {POPULAR_SEARCH_TERMS.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => handleQuickTerm(term)}
              className="font-medium text-slate-700 underline decoration-slate-300 underline-offset-4 transition-colors hover:text-[#0F5257] hover:decoration-[#0F5257] whitespace-nowrap shrink-0"
            >
              {term}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
