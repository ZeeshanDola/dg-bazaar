import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { Review, ShopCategory } from '../features/shops/types';

export type DirectoryView = 'home' | 'shop' | 'search';

interface DirectoryState {
  view: DirectoryView;
  selectedShopId: string | null;
  selectedCategory: 'All' | ShopCategory;
  searchQuery: string;
  customReviews: Record<string, Review[]>;
}

interface DirectoryContextValue extends DirectoryState {
  goHome: (category?: 'All' | ShopCategory) => void;
  openShop: (shopId: string) => void;
  runSearch: (query: string, category?: 'All' | ShopCategory) => void;
  setSelectedCategory: (category: 'All' | ShopCategory) => void;
  setSearchQuery: (query: string) => void;
  addReview: (shopId: string, review: Omit<Review, 'id' | 'date'>) => void;
}

const DirectoryContext = createContext<DirectoryContextValue | null>(null);

function parseHashRoute(): Pick<
  DirectoryState,
  'view' | 'selectedShopId' | 'searchQuery' | 'selectedCategory'
> {
  if (typeof window === 'undefined') {
    return { view: 'home', selectedShopId: null, searchQuery: '', selectedCategory: 'All' };
  }

  const rawHash = window.location.hash.replace(/^#/, '');
  if (!rawHash || rawHash === 'home') {
    return { view: 'home', selectedShopId: null, searchQuery: '', selectedCategory: 'All' };
  }

  if (rawHash.startsWith('shop/')) {
    const shopId = decodeURIComponent(rawHash.slice('shop/'.length));
    return {
      view: 'shop',
      selectedShopId: shopId || null,
      searchQuery: '',
      selectedCategory: 'All',
    };
  }

  if (rawHash.startsWith('search')) {
    const queryPart = rawHash.split('?')[1] ?? '';
    const params = new URLSearchParams(queryPart);
    const q = params.get('q') ?? '';
    const cat = params.get('cat') as 'All' | ShopCategory | null;
    return {
      view: 'search',
      selectedShopId: null,
      searchQuery: q,
      selectedCategory: cat || 'All',
    };
  }

  return { view: 'home', selectedShopId: null, searchQuery: '', selectedCategory: 'All' };
}

export function DirectoryProvider({ children }: { children: ReactNode }) {
  const initial = parseHashRoute();
  const [view, setView] = useState<DirectoryView>(initial.view);
  const [selectedShopId, setSelectedShopId] = useState<string | null>(initial.selectedShopId);
  const [selectedCategory, setSelectedCategory] = useState<'All' | ShopCategory>(
    initial.selectedCategory
  );
  const [searchQuery, setSearchQuery] = useState<string>(initial.searchQuery);
  const [customReviews, setCustomReviews] = useState<Record<string, Review[]>>({});

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHashRoute();
      setView(next.view);
      setSelectedShopId(next.selectedShopId);
      setSearchQuery(next.searchQuery);
      setSelectedCategory(next.selectedCategory);
    };

    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const goHome = useCallback((category: 'All' | ShopCategory = 'All') => {
    setView('home');
    setSelectedShopId(null);
    setSelectedCategory(category);
    setSearchQuery('');
    window.location.hash = 'home';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openShop = useCallback((shopId: string) => {
    setView('shop');
    setSelectedShopId(shopId);
    window.location.hash = `shop/${encodeURIComponent(shopId)}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const runSearch = useCallback(
    (query: string, category: 'All' | ShopCategory = 'All') => {
      const trimmed = query.trim();
      setSearchQuery(trimmed);
      setSelectedCategory(category);
      setSelectedShopId(null);
      setView('search');

      const params = new URLSearchParams();
      if (trimmed) params.set('q', trimmed);
      if (category !== 'All') params.set('cat', category);
      const qs = params.toString();
      window.location.hash = qs ? `search?${qs}` : 'search';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    []
  );

  const addReview = useCallback(
    (shopId: string, review: Omit<Review, 'id' | 'date'>) => {
      const formattedDate = new Intl.DateTimeFormat('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }).format(new Date());

      const newReview: Review = {
        ...review,
        id: `custom-${Date.now()}`,
        date: formattedDate,
      };

      setCustomReviews((prev) => ({
        ...prev,
        [shopId]: [newReview, ...(prev[shopId] ?? [])],
      }));
    },
    []
  );

  const value = useMemo<DirectoryContextValue>(
    () => ({
      view,
      selectedShopId,
      selectedCategory,
      searchQuery,
      customReviews,
      goHome,
      openShop,
      runSearch,
      setSelectedCategory,
      setSearchQuery,
      addReview,
    }),
    [
      view,
      selectedShopId,
      selectedCategory,
      searchQuery,
      customReviews,
      goHome,
      openShop,
      runSearch,
      addReview,
    ]
  );

  return <DirectoryContext.Provider value={value}>{children}</DirectoryContext.Provider>;
}

export function useDirectory(): DirectoryContextValue {
  const ctx = useContext(DirectoryContext);
  if (!ctx) {
    throw new Error('useDirectory must be used inside a DirectoryProvider');
  }
  return ctx;
}
