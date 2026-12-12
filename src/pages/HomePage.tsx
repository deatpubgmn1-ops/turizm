import { ArrowRight } from 'lucide-react';
import {
  COUNTRY_FILTERS,
  TRAVEL_CATALOG,
  getCountrySummary,
  getFeaturedItems,
} from '../data/catalog';
import { CountryFilterKey, SearchFilters } from '../types/travel';
import { IMAGES, formatUzs } from '../utils/format';
import { SearchBar } from '../components/SearchBar';
import { TravelCard } from '../components/TravelCard';
import { TravelImage } from '../components/TravelImage';

interface HomePageProps {
  filters: SearchFilters;
  favorites: string[];
  onUpdateFilters: (patch: Partial<SearchFilters>) => void;
  onToggleFavorite: (id: string) => void;
  onNavigate: (path: string) => void;
  onSelectCountry: (country: CountryFilterKey) => void;
}

export function HomePage({
  filters,
  favorites,
  onUpdateFilters,
  onToggleFavorite,
  onNavigate,
  onSelectCountry,
}: HomePageProps) {
  const featured = getFeaturedItems();
  const countries = COUNTRY_FILTERS.filter(
    (c): c is Exclude<CountryFilterKey, 'Barchasi'> => c !== 'Barchasi'
  );

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[580px] lg:min-h-[640px] flex items-end bg-[#0B2545] overflow-hidden">
        <div className="absolute inset-0">
          <TravelImage
            src={IMAGES.uzbekistan}
            alt="Samarqand Registon maydoni — TRAVELGO asosiy manzarasi"
            focus="center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0B2545]/90 via-[#0B2545]/50 to-[#0B2545]/25"
          />
        </div>

        <div className="relative z-10 w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-10 sm:pb-14 space-y-8">
          <div className="max-w-2xl space-y-4">
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[#E8DFD1]">
              O‘zbekiston · Turkiya · BAA · Maldiv · Yevropa va Osiyo
            </p>
            <h1
              className="font-display text-white font-semibold tracking-tight leading-[1.12]"
              style={{
                fontSize: 'clamp(2.25rem, 4.2vw, 3.75rem)',
                textWrap: 'balance',
              }}
            >
              Dunyoning eng nafis manzillariga puxta rejalashtirilgan sayohatlar
            </h1>
            <p className="text-sm sm:text-base text-[#EAE3D5] leading-relaxed max-w-xl">
              108 ta saralangan yo‘nalish, nufuzli mehmonxonalar va mualliflik turlari.
              Barcha narxlar so‘mda (UZS) shaffof hisoblanadi, bandlovlar esa qulay
              demo rejimida ishlaydi.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('/yonalishlar')}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#0B2545] bg-[#F3ECE1] hover:bg-white rounded-lg transition-colors duration-150 cursor-pointer"
              >
                Yo‘nalishlarni ko‘rish
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/turlar')}
                className="inline-flex items-center px-5 py-3 text-sm font-medium text-white border border-white/35 hover:bg-white/10 rounded-lg transition-colors duration-150 cursor-pointer"
              >
                Tayyor tur paketlari
              </button>
            </div>
          </div>

          {/* Search Bar anchored in Hero */}
          <SearchBar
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
            onSubmit={() => onNavigate('/yonalishlar')}
          />
        </div>
      </section>

      {/* Editorial KPI Strip */}
      <section className="bg-[#F3ECE1] border-b border-[#E6DCCB]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          <div>
            <div className="font-display text-2xl sm:text-3xl font-semibold text-[#0B2545] tabular-nums">
              {TRAVEL_CATALOG.length}+
            </div>
            <div className="text-xs sm:text-sm text-[#475569] mt-1">
              Noyob yo‘nalish, mehmonxona va turlar
            </div>
          </div>
          <div>
            <div className="font-display text-2xl sm:text-3xl font-semibold text-[#0B2545] tabular-nums">
              11 hudud
            </div>
            <div className="text-xs sm:text-sm text-[#475569] mt-1">
              O‘zbekiston va mashhur xalqaro davlatlar
            </div>
          </div>
          <div>
            <div className="font-display text-2xl sm:text-3xl font-semibold text-[#0B2545] tabular-nums">
              100% UZS
            </div>
            <div className="text-xs sm:text-sm text-[#475569] mt-1">
              Milliy valyutada taxminiy narx hisobi
            </div>
          </div>
          <div>
            <div className="font-display text-2xl sm:text-3xl font-semibold text-[#0B2545]">
              Demo bron
            </div>
            <div className="text-xs sm:text-sm text-[#475569] mt-1">
              Tezkor rejalashtirish va xulosa olish
            </div>
          </div>
        </div>
      </section>

      {/* Featured Collection Grid */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E6DCCB] pb-6">
          <div className="space-y-2 max-w-xl">
            <p className="text-xs font-semibold tracking-wider text-[#134E8E]">
              Tanlangan to‘plam
            </p>
            <h2
              className="font-display text-2xl sm:text-3xl font-semibold text-[#0B2545]"
              style={{ textWrap: 'balance' }}
            >
              Mavsumning eng sara sayohat manzillari
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/yonalishlar')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#134E8E] hover:text-[#0B2545] transition-colors cursor-pointer shrink-0"
          >
            Barcha {TRAVEL_CATALOG.length} ta manzilni ko‘rish
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {featured.map((item) => (
            <TravelCard
              key={item.id}
              item={item}
              isFavorite={favorites.includes(item.id)}
              onToggleFavorite={onToggleFavorite}
              onOpenDetail={(slug) => onNavigate(`/yonalish/${slug}`)}
            />
          ))}
        </div>
      </section>

      {/* Country Directory Section */}
      <section className="bg-[#F3ECE1]/65 border-y border-[#E6DCCB]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-10">
          <div className="space-y-2 max-w-xl">
            <p className="text-xs font-semibold tracking-wider text-[#134E8E]">
              Geografik qamrov
            </p>
            <h2
              className="font-display text-2xl sm:text-3xl font-semibold text-[#0B2545]"
              style={{ textWrap: 'balance' }}
            >
              Davlatlar bo‘yicha sayohat katalogi
            </h2>
            <p className="text-sm text-[#475569]">
              Istalgan mamlakatni tanlang va shu hududga oid yo‘nalishlar, mehmonxonalar hamda tayyor turlarni ko‘ring.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {countries.map((country) => {
              const summary = getCountrySummary(country);
              return (
                <button
                  key={country}
                  type="button"
                  onClick={() => onSelectCountry(country)}
                  className="group bg-white border border-[#E6DCCB] hover:border-[#134E8E] rounded-xl p-5 text-left transition-all duration-150 hover:-translate-y-0.5 cursor-pointer flex flex-col justify-between gap-4"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-display text-lg font-semibold text-[#0B2545] group-hover:text-[#134E8E] transition-colors">
                        {country}
                      </h3>
                      <p className="text-xs text-[#64748B] mt-1 tabular-nums">
                        {summary.count} ta taklif
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#94A3B8] group-hover:text-[#134E8E] transition-colors shrink-0 mt-1" />
                  </div>

                  <div className="pt-3 border-t border-[#F0E9DC] text-xs text-[#475569] tabular-nums">
                    Boshlang‘ich narx:{' '}
                    <span className="font-semibold text-[#0B2545]">
                      {formatUzs(summary.minPrice)}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Editorial Assurance & Demo Notice Section */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="bg-white border border-[#E6DCCB] rounded-xl p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-semibold tracking-wider text-[#134E8E]">
              TRAVELGO standartlari
            </p>
            <h2
              className="font-display text-2xl sm:text-3xl font-semibold text-[#0B2545]"
              style={{ textWrap: 'balance' }}
            >
              Har bir safar uchun aniq ma’lumot va puxta tayyorgarlik
            </h2>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              Platformamizdagi har bir manzil uchun eng qulay sayohat mavsumi, viza tartibi,
              Toshkentdan taxminiy parvoz davomiyligi, mahalliy valyuta va diqqatga sazovor joylar
              ro‘yxati jamlangan. Demo bron qilish bo‘limida esa safar xarajatingizni oldindan
              hisoblab ko‘rishingiz mumkin.
            </p>
          </div>
          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
            <button
              type="button"
              onClick={() => onNavigate('/bron')}
              className="px-6 py-3.5 text-sm font-semibold text-white bg-[#0B2545] hover:bg-[#134E8E] rounded-lg transition-colors cursor-pointer text-center"
            >
              Demo bron qilish sahifasiga o‘tish
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/aloqa')}
              className="px-6 py-3.5 text-sm font-semibold text-[#0B2545] bg-[#F3ECE1] hover:bg-[#E6DCCB] rounded-lg transition-colors cursor-pointer text-center"
            >
              Sayohat bo‘yicha maslahat olish
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
