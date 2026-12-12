import { useEffect, useMemo, useState } from 'react';
import { Heart, RotateCcw, SlidersHorizontal } from 'lucide-react';
import { COUNTRY_FILTERS, TRAVEL_CATALOG } from '../data/catalog';
import { CatalogType, CountryFilterKey, SearchFilters } from '../types/travel';
import { SearchBar } from '../components/SearchBar';
import { TravelCard } from '../components/TravelCard';

interface CatalogPageProps {
  mode: 'all' | 'hotel' | 'tour';
  filters: SearchFilters;
  favorites: string[];
  onUpdateFilters: (patch: Partial<SearchFilters>) => void;
  onResetFilters: () => void;
  onToggleFavorite: (id: string) => void;
  onNavigate: (path: string) => void;
}

const ITEMS_PER_PAGE = 12;

export function CatalogPage({
  mode,
  filters,
  favorites,
  onUpdateFilters,
  onResetFilters,
  onToggleFavorite,
  onNavigate,
}: CatalogPageProps) {
  const [page, setPage] = useState(1);

  useEffect(() => {
    setPage(1);
  }, [
    mode,
    filters.query,
    filters.country,
    filters.type,
    filters.sortBy,
    filters.onlyFavorites,
  ]);

  const effectiveType: 'all' | CatalogType = mode === 'all' ? filters.type : mode;

  const filteredItems = useMemo(() => {
    const q = filters.query.trim().toLowerCase();

    const list = TRAVEL_CATALOG.filter((item) => {
      if (effectiveType !== 'all' && item.type !== effectiveType) return false;
      if (filters.country !== 'Barchasi' && item.countryFilter !== filters.country)
        return false;
      if (filters.onlyFavorites && !favorites.includes(item.id)) return false;

      if (q) {
        const haystack = [
          item.title,
          item.country,
          item.city,
          item.shortDescription,
          ...item.attractions,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });

    return [...list].sort((a, b) => {
      if (filters.sortBy === 'price-asc') return a.priceUzs - b.priceUzs;
      if (filters.sortBy === 'price-desc') return b.priceUzs - a.priceUzs;
      if (filters.sortBy === 'rating') return b.rating - a.rating;
      return 0;
    });
  }, [
    effectiveType,
    filters.country,
    filters.onlyFavorites,
    filters.query,
    filters.sortBy,
    favorites,
  ]);

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / ITEMS_PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const paginatedItems = filteredItems.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const pageMeta =
    mode === 'hotel'
      ? {
          kicker: 'Mehmonxonalar katalogi',
          title: 'Dunyoning nufuzli mehmonxona va kurortlari',
          subtitle:
            'Butik hovlilardan tortib okean ustidagi 5 yulduzli villalargacha — kechalik taxminiy narxlar bilan.',
        }
      : mode === 'tour'
      ? {
          kicker: 'Mualliflik tur paketlari',
          title: 'Tayyor sayohat dasturlari va marshrutlar',
          subtitle:
            'Aviachipta, transfer, mehmonxona va ekskursiyalarni birlashtiruvchi mukammal sayohat paketlari.',
        }
      : {
          kicker: 'To‘liq sayohat katalogi',
          title: 'Barcha yo‘nalishlar, mehmonxonalar va turlar',
          subtitle:
            'O‘zbekiston va 10 dan ortiq xalqaro hududlardagi 108 ta sara manzilni qidiring va saralang.',
        };

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      {/* Header */}
      <div className="space-y-3 border-b border-[#E6DCCB] pb-7">
        <p className="text-xs font-semibold tracking-wider text-[#134E8E]">
          {pageMeta.kicker}
        </p>
        <h1
          className="font-display text-3xl sm:text-4xl font-semibold text-[#0B2545]"
          style={{ textWrap: 'balance' }}
        >
          {pageMeta.title}
        </h1>
        <p className="text-sm sm:text-base text-[#475569] max-w-2xl">
          {pageMeta.subtitle}
        </p>
      </div>

      {/* Search Bar */}
      <SearchBar
        compact
        query={filters.query}
        country={filters.country}
        checkIn={filters.checkIn}
        checkOut={filters.checkOut}
        guests={filters.guests}
        onQueryChange={(query) => onUpdateFilters({ query })}
        onCountryChange={(country) => onUpdateFilters({ country })}
        onDatesChange={(checkIn, checkOut) =>
          onUpdateFilters({ checkIn, checkOut })
        }
        onGuestsChange={(guests) => onUpdateFilters({ guests })}
        onSubmit={() => setPage(1)}
      />

      {/* Country & Type Filter Controls */}
      <div className="space-y-4">
        {/* Country Filter Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          {COUNTRY_FILTERS.map((country) => {
            const active = filters.country === country;
            return (
              <button
                key={country}
                type="button"
                onClick={() => onUpdateFilters({ country: country as CountryFilterKey })}
                className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#0B2545] text-white border-[#0B2545]'
                    : 'bg-white text-[#3E4C5E] border-[#E6DCCB] hover:border-[#134E8E] hover:text-[#0B2545]'
                }`}
              >
                {country}
              </button>
            );
          })}
        </div>

        {/* Secondary Toolbar: Category Tabs, Favorites Filter, Sort, Count */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-2">
          <div className="flex flex-wrap items-center gap-2">
            {mode === 'all' && (
              <div className="inline-flex items-center p-1 bg-[#F3ECE1] border border-[#E6DCCB] rounded-lg">
                {(
                  [
                    { key: 'all', label: 'Barchasi' },
                    { key: 'destination', label: "Yo'nalishlar" },
                    { key: 'hotel', label: 'Mehmonxonalar' },
                    { key: 'tour', label: 'Turlar' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => onUpdateFilters({ type: tab.key })}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      filters.type === tab.key
                        ? 'bg-white text-[#0B2545] font-semibold shadow-sm'
                        : 'text-[#475569] hover:text-[#0B2545]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            )}

            <button
              type="button"
              onClick={() =>
                onUpdateFilters({ onlyFavorites: !filters.onlyFavorites })
              }
              aria-pressed={filters.onlyFavorites}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                filters.onlyFavorites
                  ? 'bg-[#134E8E] text-white border-[#134E8E]'
                  : 'bg-white text-[#0B2545] border-[#E6DCCB] hover:border-[#134E8E]'
              }`}
            >
              <Heart
                className="w-3.5 h-3.5"
                fill={filters.onlyFavorites ? 'currentColor' : 'none'}
              />
              <span className="tabular-nums">Sevimlilar ({favorites.length})</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between md:justify-end gap-3">
            <span className="text-xs text-[#475569] tabular-nums">
              Jami: <strong className="text-[#0B2545]">{filteredItems.length}</strong> ta natija
            </span>

            <div className="inline-flex items-center gap-2">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#64748B]" />
              <select
                aria-label="Saralash tartibi"
                value={filters.sortBy}
                onChange={(e) =>
                  onUpdateFilters({
                    sortBy: e.target.value as SearchFilters['sortBy'],
                  })
                }
                className="h-9 px-3 text-xs font-medium text-[#0B2545] bg-white border border-[#E6DCCB] rounded-lg focus:outline-none focus:border-[#134E8E] cursor-pointer"
              >
                <option value="recommended">Tavsiya etilgan</option>
                <option value="price-asc">Narx: arzondan qimmatga</option>
                <option value="price-desc">Narx: qimmatdan arzonga</option>
                <option value="rating">Reyting bo‘yicha</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Results Grid or Empty State */}
      {paginatedItems.length === 0 ? (
        <div className="bg-white border border-[#E6DCCB] rounded-xl p-12 text-center space-y-4">
          <h2 className="font-display text-xl font-semibold text-[#0B2545]">
            Mos natijalar topilmadi
          </h2>
          <p className="text-sm text-[#475569] max-w-md mx-auto">
            {filters.onlyFavorites
              ? 'Siz hali sevimli manzillarni belgilamadingiz yoki tanlangan filtrlar bo‘yicha sevimli takliflar mavjud emas.'
              : 'Qidiruv so‘zingiz yoki tanlangan davlat filtrini o‘zgartirib ko‘ring.'}
          </p>
          <button
            type="button"
            onClick={onResetFilters}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#0B2545] hover:bg-[#134E8E] rounded-lg transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Filtrlarni tozalash
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {paginatedItems.map((item) => (
              <TravelCard
                key={item.id}
                item={item}
                isFavorite={favorites.includes(item.id)}
                onToggleFavorite={onToggleFavorite}
                onOpenDetail={(slug) => onNavigate(`/yonalish/${slug}`)}
              />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="pt-6 border-t border-[#E6DCCB] flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-xs text-[#475569] tabular-nums">
                Sahifa {currentPage} / {totalPages} · Ko‘rsatilmoqda{' '}
                {(currentPage - 1) * ITEMS_PER_PAGE + 1}–
                {Math.min(currentPage * ITEMS_PER_PAGE, filteredItems.length)} (jami{' '}
                {filteredItems.length})
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  disabled={currentPage === 1}
                  onClick={() => {
                    setPage((p) => Math.max(1, p - 1));
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-3.5 py-2 text-xs font-medium rounded-lg border border-[#E6DCCB] bg-white text-[#0B2545] disabled:opacity-40 hover:border-[#134E8E] transition-colors cursor-pointer disabled:cursor-not-allowed"
                >
                  Oldingi
                </button>

                {Array.from({ length: totalPages }, (_, idx) => idx + 1).map(
                  (num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => {
                        setPage(num);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className={`w-9 h-9 text-xs font-medium rounded-lg border tabular-nums transition-colors cursor-pointer ${
                        num === currentPage
                          ? 'bg-[#0B2545] text-white border-[#0B2545]'
                          : 'bg-white text-[#0B2545] border-[#E6DCCB] hover:border-[#134E8E]'
                      }`}
                    >
                      {num}
                    </button>
                  )
                )}

                <button
                  type="button"
                  disabled={currentPage === totalPages}
                  onClick={() => {
                    setPage((p) => Math.min(totalPages, p + 1));
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-3.5 py-2 text-xs font-medium rounded-lg border border-[#E6DCCB] bg-white text-[#0B2545] disabled:opacity-40 hover:border-[#134E8E] transition-colors cursor-pointer disabled:cursor-not-allowed"
                >
                  Keyingi
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
