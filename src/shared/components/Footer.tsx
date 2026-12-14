import { useDirectory } from '../../context/DirectoryContext';
import type { ShopCategory } from '../../features/shops/types';

const FOOTER_CATEGORIES: Array<{ label: string; value: ShopCategory }> = [
  { label: 'Clothing & Textiles', value: 'Clothing' },
  { label: 'Food & Mithai', value: 'Food' },
  { label: 'Electronics & Solar', value: 'Electronics' },
  { label: 'Household & Pottery', value: 'Household' },
];

export function Footer() {
  const { goHome, runSearch } = useDirectory();

  return (
    <footer className="mt-20 border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          <div className="space-y-3">
            <p className="font-display text-lg font-semibold text-slate-900">
              DG Bazaar
            </p>
            <p className="max-w-xs text-sm leading-relaxed text-slate-600">
              An independent local business directory connecting residents and visitors
              with established shops across Dera Ghazi Khan, Punjab.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-wide text-slate-900">
              Browse Categories
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
              {FOOTER_CATEGORIES.map((cat) => (
                <li key={cat.value}>
                  <button
                    type="button"
                    onClick={() => goHome(cat.value)}
                    className="transition-colors hover:text-[#0F5257]"
                  >
                    {cat.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-wide text-slate-900">
              Major Markets
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
              {['Saddar Bazaar', 'College Road', 'Traffic Chowk', 'Jampur Road'].map(
                (area) => (
                  <li key={area}>
                    <button
                      type="button"
                      onClick={() => runSearch(area)}
                      className="transition-colors hover:text-[#0F5257]"
                    >
                      {area}
                    </button>
                  </li>
                )
              )}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} DG Bazaar · Dera Ghazi Khan</p>
          <p>Curated city commerce directory · All prices in PKR</p>
        </div>
      </div>
    </footer>
  );
}
