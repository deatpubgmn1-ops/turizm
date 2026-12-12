import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { TRAVEL_CATALOG } from './data/catalog';
import {
  CountryFilterKey,
  DemoBooking,
  SearchFilters,
} from './types/travel';
import { getDefaultDates } from './utils/format';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { CatalogPage } from './pages/CatalogPage';
import { DetailPage } from './pages/DetailPage';
import { BookingPage } from './pages/BookingPage';
import { ContactPage } from './pages/ContactPage';

const FAVORITES_KEY = 'travelgo_favorites_v1';
const BOOKINGS_KEY = 'travelgo_demo_bookings_v1';

function createInitialFilters(): SearchFilters {
  const { checkIn, checkOut } = getDefaultDates();
  return {
    query: '',
    country: 'Barchasi',
    type: 'all',
    checkIn,
    checkOut,
    guests: { adults: 2, children: 0 },
    sortBy: 'recommended',
    onlyFavorites: false,
  };
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(
    () => window.location.pathname || '/'
  );
  const [filters, setFilters] = useState<SearchFilters>(createInitialFilters);
  const [selectedBookingItemId, setSelectedBookingItemId] = useState<string>(
    TRAVEL_CATALOG[0].id
  );
  const [selectedBookingTier, setSelectedBookingTier] = useState<
    'Standart' | 'Komfort' | 'Lyuks'
  >('Komfort');

  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(FAVORITES_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [demoBookings, setDemoBookings] = useState<DemoBooking[]>(() => {
    try {
      const raw = localStorage.getItem(BOOKINGS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    } catch {
      // Ignore storage quota errors
    }
  }, [favorites]);

  useEffect(() => {
    try {
      localStorage.setItem(BOOKINGS_KEY, JSON.stringify(demoBookings));
    } catch {
      // Ignore storage quota errors
    }
  }, [demoBookings]);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((path: string) => {
    if (path !== window.location.pathname) {
      window.history.pushState({}, '', path);
    }
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const updateFilters = useCallback((patch: Partial<SearchFilters>) => {
    setFilters((prev) => ({ ...prev, ...patch }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters(createInitialFilters());
  }, []);

  const toggleFavorite = useCallback((id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }, []);

  const handleSelectCountryFromHome = useCallback(
    (country: CountryFilterKey) => {
      setFilters((prev) => ({
        ...prev,
        country,
        type: 'all',
        onlyFavorites: false,
      }));
      navigate('/yonalishlar');
    },
    [navigate]
  );

  const handleBookItem = useCallback(
    (itemId: string, tier: 'Standart' | 'Komfort' | 'Lyuks') => {
      setSelectedBookingItemId(itemId);
      setSelectedBookingTier(tier);
      navigate('/bron');
    },
    [navigate]
  );

  const handleCreateDemoBooking = useCallback((booking: DemoBooking) => {
    setDemoBookings((prev) => [booking, ...prev]);
  }, []);

  const handleRemoveDemoBooking = useCallback((id: string) => {
    setDemoBookings((prev) => prev.filter((b) => b.id !== id));
  }, []);

  const renderPage = () => {
    if (currentPath === '/' || currentPath === '') {
      return (
        <HomePage
          filters={filters}
          favorites={favorites}
          onUpdateFilters={updateFilters}
          onToggleFavorite={toggleFavorite}
          onNavigate={navigate}
          onSelectCountry={handleSelectCountryFromHome}
        />
      );
    }

    if (currentPath === '/yonalishlar') {
      return (
        <CatalogPage
          mode="all"
          filters={filters}
          favorites={favorites}
          onUpdateFilters={updateFilters}
          onResetFilters={resetFilters}
          onToggleFavorite={toggleFavorite}
          onNavigate={navigate}
        />
      );
    }

    if (currentPath === '/mehmonxonalar') {
      return (
        <CatalogPage
          mode="hotel"
          filters={filters}
          favorites={favorites}
          onUpdateFilters={updateFilters}
          onResetFilters={resetFilters}
          onToggleFavorite={toggleFavorite}
          onNavigate={navigate}
        />
      );
    }

    if (currentPath === '/turlar') {
      return (
        <CatalogPage
          mode="tour"
          filters={filters}
          favorites={favorites}
          onUpdateFilters={updateFilters}
          onResetFilters={resetFilters}
          onToggleFavorite={toggleFavorite}
          onNavigate={navigate}
        />
      );
    }

    if (currentPath.startsWith('/yonalish/')) {
      const slug = currentPath.replace('/yonalish/', '').split('?')[0];
      return (
        <DetailPage
          slug={slug}
          filters={filters}
          favorites={favorites}
          onToggleFavorite={toggleFavorite}
          onUpdateFilters={updateFilters}
          onBookItem={handleBookItem}
          onNavigate={navigate}
        />
      );
    }

    if (currentPath === '/bron') {
      return (
        <BookingPage
          selectedItemId={selectedBookingItemId}
          selectedTier={selectedBookingTier}
          filters={filters}
          favorites={favorites}
          demoBookings={demoBookings}
          onSelectItemId={setSelectedBookingItemId}
          onSelectTier={setSelectedBookingTier}
          onUpdateFilters={updateFilters}
          onCreateDemoBooking={handleCreateDemoBooking}
          onRemoveDemoBooking={handleRemoveDemoBooking}
          onToggleFavorite={toggleFavorite}
          onNavigate={navigate}
        />
      );
    }

    if (currentPath === '/aloqa') {
      return <ContactPage />;
    }

    return (
      <HomePage
        filters={filters}
        favorites={favorites}
        onUpdateFilters={updateFilters}
        onToggleFavorite={toggleFavorite}
        onNavigate={navigate}
        onSelectCountry={handleSelectCountryFromHome}
      />
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#0B2545]">
      <Header currentPath={currentPath} onNavigate={navigate} />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPath}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
