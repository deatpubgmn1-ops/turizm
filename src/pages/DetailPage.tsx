import { useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  Check,
  Clock,
  Globe,
  Heart,
  MapPin,
  Plane,
  Star,
  Sun,
  Users,
  Wallet,
} from 'lucide-react';
import { TRAVEL_CATALOG, getItemBySlug } from '../data/catalog';
import { SearchFilters } from '../types/travel';
import { calculateNights, formatUzs, getTypeLabel } from '../utils/format';
import { TravelImage } from '../components/TravelImage';
import { TravelCard } from '../components/TravelCard';

interface DetailPageProps {
  slug: string;
  filters: SearchFilters;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onUpdateFilters: (patch: Partial<SearchFilters>) => void;
  onBookItem: (itemId: string, tier: 'Standart' | 'Komfort' | 'Lyuks') => void;
  onNavigate: (path: string) => void;
}

export function DetailPage({
  slug,
  filters,
  favorites,
  onToggleFavorite,
  onUpdateFilters,
  onBookItem,
  onNavigate,
}: DetailPageProps) {
  const item = getItemBySlug(slug);
  const [tier, setTier] = useState<'Standart' | 'Komfort' | 'Lyuks'>('Komfort');

  if (!item) {
    return (
      <div className="max-w-[900px] mx-auto px-4 sm:px-6 py-20 text-center space-y-5">
        <h1 className="font-display text-3xl font-semibold text-[#0B2545]">
          Yo‘nalish topilmadi
        </h1>
        <p className="text-sm text-[#475569]">
          Siz izlagan manzil mavjud emas yoki katalogdan o‘zgartirilgan bo‘lishi mumkin.
        </p>
        <button
          type="button"
          onClick={() => onNavigate('/yonalishlar')}
          className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0B2545] hover:bg-[#134E8E] rounded-lg transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Katalogga qaytish
        </button>
      </div>
    );
  }

  const isFavorite = favorites.includes(item.id);
  const nights = calculateNights(filters.checkIn, filters.checkOut);
  const guestMultiplier =
    item.priceUnit === 'kecha uchun'
      ? Math.max(1, Math.ceil((filters.guests.adults + filters.guests.children * 0.5) / 2))
      : filters.guests.adults + filters.guests.children * 0.65;
  const tierMultiplier = tier === 'Lyuks' ? 1.35 : tier === 'Komfort' ? 1.12 : 1;
  const durationFactor = item.priceUnit === 'kecha uchun' ? nights : 1;
  const estimatedTotal = Math.round(
    item.priceUzs * durationFactor * guestMultiplier * tierMultiplier
  );

  const related = TRAVEL_CATALOG.filter(
    (other) =>
      other.id !== item.id &&
      (other.countryFilter === item.countryFilter || other.type === item.type)
  ).slice(0, 3);

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
      {/* Breadcrumb */}
      <nav aria-label="Sahifa yo'li" className="flex flex-wrap items-center gap-2 text-xs text-[#475569]">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="hover:text-[#0B2545]"
        >
          Bosh sahifa
        </a>
        <span aria-hidden="true">/</span>
        <a
          href="/yonalishlar"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/yonalishlar');
          }}
          className="hover:text-[#0B2545]"
        >
          Yo‘nalishlar
        </a>
        <span aria-hidden="true">/</span>
        <span className="text-[#134E8E] font-medium">{item.country}</span>
        <span aria-hidden="true">/</span>
        <span className="text-[#0B2545] font-medium truncate max-w-[260px]">
          {item.title}
        </span>
      </nav>

      {/* Main Split: Left Editorial & Photography / Right Contiguous Booking Module */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left Column */}
        <div className="lg:col-span-8 space-y-8">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#475569]">
              <span className="font-semibold text-[#134E8E]">
                {getTypeLabel(item.type)}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#134E8E]" />
                {item.city}, {item.country}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 tabular-nums font-semibold text-[#0B2545]">
                <Star className="w-3.5 h-3.5 text-[#134E8E]" fill="currentColor" />
                {item.rating.toFixed(1)}
              </span>
              {item.hotelStars && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{item.hotelStars} yulduzli mehmonxona</span>
                </>
              )}
            </div>

            <div className="flex items-start justify-between gap-4">
              <h1
                className="font-display text-2xl sm:text-4xl font-semibold text-[#0B2545] leading-tight"
                style={{ textWrap: 'balance' }}
              >
                {item.title}
              </h1>

              <button
                type="button"
                onClick={() => onToggleFavorite(item.id)}
                aria-pressed={isFavorite}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border text-xs font-semibold shrink-0 transition-colors cursor-pointer ${
                  isFavorite
                    ? 'bg-[#0B2545] text-white border-[#0B2545]'
                    : 'bg-white text-[#0B2545] border-[#E6DCCB] hover:border-[#134E8E]'
                }`}
              >
                <Heart
                  className="w-4 h-4"
                  fill={isFavorite ? 'currentColor' : 'none'}
                />
                <span className="hidden sm:inline">
                  {isFavorite ? 'Saqlangan' : 'Sevimlilarga'}
                </span>
              </button>
            </div>
          </div>

          {/* Large Feature Photo */}
          <div className="aspect-[16/10] bg-[#F3ECE1] rounded-xl overflow-hidden border border-[#E6DCCB]">
            <TravelImage
              src={item.image}
              alt={`${item.title} — ${item.city}, ${item.country}`}
              focus={item.imageFocus}
            />
          </div>

          {/* Description */}
          <div className="space-y-4">
            <h2 className="font-display text-2xl font-semibold text-[#0B2545]">
              Manzil haqida umumiy ma’lumot
            </h2>
            <p className="text-base text-[#3E4C5E] leading-relaxed">
              {item.description}
            </p>
          </div>

          {/* Attractions & Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[#E6DCCB]">
            <div className="bg-white border border-[#E6DCCB] rounded-xl p-6 space-y-4">
              <h3 className="font-display text-lg font-semibold text-[#0B2545]">
                Diqqatga sazovor joylar
              </h3>
              <ul className="space-y-2.5 text-sm text-[#3E4C5E]">
                {item.attractions.map((attr, idx) => (
                  <li key={attr} className="flex items-start gap-2.5">
                    <span className="text-xs font-semibold text-[#134E8E] tabular-nums mt-0.5">
                      0{idx + 1}.
                    </span>
                    <span>{attr}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#F3ECE1]/60 border border-[#E6DCCB] rounded-xl p-6 space-y-4">
              <h3 className="font-display text-lg font-semibold text-[#0B2545]">
                Asosiy qulayliklar va afzalliklar
              </h3>
              <ul className="space-y-2.5 text-sm text-[#3E4C5E]">
                {item.highlights.map((hl) => (
                  <li key={hl} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#134E8E] shrink-0 mt-0.5" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Travel Information Grid */}
          <div className="space-y-4 pt-4 border-t border-[#E6DCCB]">
            <h2 className="font-display text-2xl font-semibold text-[#0B2545]">
              Sayohat ma’lumotlari
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="bg-white border border-[#E6DCCB] rounded-xl p-4 space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-medium text-[#64748B]">
                  <Sun className="w-4 h-4 text-[#134E8E]" />
                  Eng qulay mavsum
                </div>
                <div className="text-sm font-semibold text-[#0B2545]">
                  {item.travelInfo.bestSeason}
                </div>
              </div>

              <div className="bg-white border border-[#E6DCCB] rounded-xl p-4 space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-medium text-[#64748B]">
                  <Globe className="w-4 h-4 text-[#134E8E]" />
                  Viza tartibi
                </div>
                <div className="text-sm font-semibold text-[#0B2545]">
                  {item.travelInfo.visa}
                </div>
              </div>

              <div className="bg-white border border-[#E6DCCB] rounded-xl p-4 space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-medium text-[#64748B]">
                  <Plane className="w-4 h-4 text-[#134E8E]" />
                  Parvoz vaqti
                </div>
                <div className="text-sm font-semibold text-[#0B2545]">
                  {item.travelInfo.flightTime}
                </div>
              </div>

              <div className="bg-white border border-[#E6DCCB] rounded-xl p-4 space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-medium text-[#64748B]">
                  <Wallet className="w-4 h-4 text-[#134E8E]" />
                  Mahalliy valyuta
                </div>
                <div className="text-sm font-semibold text-[#0B2545]">
                  {item.travelInfo.currency}
                </div>
              </div>

              <div className="bg-white border border-[#E6DCCB] rounded-xl p-4 space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-medium text-[#64748B]">
                  <Clock className="w-4 h-4 text-[#134E8E]" />
                  Tavsiya etilgan muddat
                </div>
                <div className="text-sm font-semibold text-[#0B2545]">
                  {item.travelInfo.recommendedStay}
                </div>
              </div>

              <div className="bg-white border border-[#E6DCCB] rounded-xl p-4 space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-medium text-[#64748B]">
                  <MapPin className="w-4 h-4 text-[#134E8E]" />
                  Iqlim sharoiti
                </div>
                <div className="text-sm font-semibold text-[#0B2545]">
                  {item.travelInfo.climate}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Contiguous Sticky Booking Module */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24">
          <div className="bg-white border border-[#E6DCCB] rounded-xl p-6 space-y-5 shadow-sm">
            <div className="border-b border-[#F0E9DC] pb-4">
              <div className="text-xs text-[#64748B]">Taxminiy boshlang‘ich narx</div>
              <div className="font-display text-2xl font-semibold text-[#0B2545] tabular-nums mt-1">
                {formatUzs(item.priceUzs)}
              </div>
              <div className="text-xs text-[#475569] mt-0.5">
                {item.priceUnit} · {item.duration}
              </div>
            </div>

            {/* Date selection */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-[#475569] mb-1">
                  Kelish sanasi
                </label>
                <div className="relative">
                  <Calendar className="w-3.5 h-3.5 text-[#64748B] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="date"
                    value={filters.checkIn}
                    onChange={(e) => onUpdateFilters({ checkIn: e.target.value })}
                    className="w-full h-10 pl-8 pr-2 text-xs text-[#0B2545] bg-[#FAF9F6] border border-[#E6DCCB] rounded-lg tabular-nums"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#475569] mb-1">
                  Ketish sanasi
                </label>
                <input
                  type="date"
                  value={filters.checkOut}
                  min={filters.checkIn}
                  onChange={(e) => onUpdateFilters({ checkOut: e.target.value })}
                  className="w-full h-10 px-2.5 text-xs text-[#0B2545] bg-[#FAF9F6] border border-[#E6DCCB] rounded-lg tabular-nums"
                />
              </div>
            </div>

            {/* Guests quick stepper */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-[#475569] mb-1">
                  Kattalar
                </label>
                <div className="flex items-center justify-between h-10 px-2.5 bg-[#FAF9F6] border border-[#E6DCCB] rounded-lg">
                  <Users className="w-3.5 h-3.5 text-[#64748B]" />
                  <select
                    value={filters.guests.adults}
                    onChange={(e) =>
                      onUpdateFilters({
                        guests: {
                          ...filters.guests,
                          adults: Number(e.target.value),
                        },
                      })
                    }
                    className="bg-transparent text-xs font-semibold text-[#0B2545] tabular-nums focus:outline-none cursor-pointer"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                      <option key={n} value={n}>
                        {n} nafar
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#475569] mb-1">
                  Bolalar
                </label>
                <div className="flex items-center justify-between h-10 px-2.5 bg-[#FAF9F6] border border-[#E6DCCB] rounded-lg">
                  <span className="text-xs text-[#64748B]">2–11 yosh</span>
                  <select
                    value={filters.guests.children}
                    onChange={(e) =>
                      onUpdateFilters({
                        guests: {
                          ...filters.guests,
                          children: Number(e.target.value),
                        },
                      })
                    }
                    className="bg-transparent text-xs font-semibold text-[#0B2545] tabular-nums focus:outline-none cursor-pointer"
                  >
                    {[0, 1, 2, 3, 4, 5].map((n) => (
                      <option key={n} value={n}>
                        {n} nafar
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Tier Selector */}
            <div className="space-y-1.5">
              <div className="text-xs font-medium text-[#475569]">
                Xizmat toifasi
              </div>
              <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#F3ECE1] rounded-lg">
                {(['Standart', 'Komfort', 'Lyuks'] as const).map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setTier(option)}
                    className={`py-2 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                      tier === option
                        ? 'bg-white text-[#0B2545] font-semibold shadow-sm'
                        : 'text-[#475569] hover:text-[#0B2545]'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Breakdown */}
            <div className="pt-3 border-t border-[#F0E9DC] space-y-2 text-xs">
              <div className="flex justify-between text-[#475569]">
                <span>Tanlangan muddat</span>
                <span className="tabular-nums font-medium text-[#0B2545]">
                  {nights} kecha
                </span>
              </div>
              <div className="flex justify-between text-[#475569]">
                <span>Mehmonlar</span>
                <span className="tabular-nums font-medium text-[#0B2545]">
                  {filters.guests.adults} katta
                  {filters.guests.children > 0
                    ? `, ${filters.guests.children} bola`
                    : ''}
                </span>
              </div>
              <div className="flex justify-between items-baseline pt-2 border-t border-[#F0E9DC]">
                <span className="text-sm font-semibold text-[#0B2545]">
                  Taxminiy jami
                </span>
                <span className="text-lg font-semibold text-[#134E8E] tabular-nums">
                  {formatUzs(estimatedTotal)}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onBookItem(item.id, tier)}
              className="w-full py-3.5 px-5 text-sm font-semibold text-white bg-[#0B2545] hover:bg-[#134E8E] rounded-lg transition-colors cursor-pointer"
            >
              Demo bron qilish
            </button>

            <p className="text-[11px] text-[#64748B] leading-relaxed">
              Demo bandlov: haqiqiy to‘lov talab etilmaydi. Tugmani bosish orqali
              bron xulosasi va ariza shakliga o‘tasiz.
            </p>
          </div>
        </aside>
      </div>

      {/* Related Destinations */}
      {related.length > 0 && (
        <section className="pt-10 border-t border-[#E6DCCB] space-y-6">
          <h2 className="font-display text-2xl font-semibold text-[#0B2545]">
            O‘xshash takliflar
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {related.map((rel) => (
              <TravelCard
                key={rel.id}
                item={rel}
                isFavorite={favorites.includes(rel.id)}
                onToggleFavorite={onToggleFavorite}
                onOpenDetail={(s) => onNavigate(`/yonalish/${s}`)}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
