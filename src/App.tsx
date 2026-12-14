import { DirectoryProvider, useDirectory } from './context/DirectoryContext';
import { HomeDiscoveryView } from './features/discovery/components/HomeDiscoveryView';
import { SearchResultsView } from './features/search/components/SearchResultsView';
import { ShopDetailView } from './features/shops/components/ShopDetailView';
import { ErrorBoundary } from './shared/components/ErrorBoundary';
import { Footer } from './shared/components/Footer';
import { Navbar } from './shared/components/Navbar';

function DirectoryRouter() {
  const { view } = useDirectory();

  if (view === 'shop') {
    return <ShopDetailView />;
  }

  if (view === 'search') {
    return <SearchResultsView />;
  }

  return <HomeDiscoveryView />;
}

export default function App() {
  return (
    <DirectoryProvider>
      <div className="flex min-h-screen flex-col bg-[#F7F8FA] text-[#111827]">
        <ErrorBoundary
          sectionName="Navigation"
          fallbackMessage="Navigation bar currently unavailable."
        >
          <Navbar />
        </ErrorBoundary>

        <div className="flex-1">
          <ErrorBoundary
            sectionName="Page Content"
            fallbackMessage="This view encountered an unexpected error."
          >
            <DirectoryRouter />
          </ErrorBoundary>
        </div>

        <Footer />
      </div>
    </DirectoryProvider>
  );
}
