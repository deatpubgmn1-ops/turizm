import { useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Heart,
  Info,
  Trash2,
} from 'lucide-react';
import { TRAVEL_CATALOG, getItemById } from '../data/catalog';
import { DemoBooking, SearchFilters } from '../types/travel';
import { calculateNights, formatUzs, getTypeLabel } from '../utils/format';
import { TravelImage } from '../components/TravelImage';

interface BookingPageProps {
  selectedItemId: string;
  selectedTier: 'Standart' | 'Komfort' | 'Lyuks';
  filters: SearchFilters;
  favorites: string[];
  demoBookings: DemoBooking[];
  onSelectItemId: (id: string) => void;
  onSelectTier: (tier: 'Standart' | 'Komfort' | 'Lyuks') => void;
  onUpdateFilters: (patch: Partial<SearchFilters>) => void;
  onCreateDemoBooking: (booking: DemoBooking) => void;
  onRemoveDemoBooking: (id: string) => void;
  onToggleFavorite: (id: string) => void;
  onNavigate: (path: string) => void;
}

export function BookingPage({
  selectedItemId,
  selectedTier,
  filters,
  favorites,
  demoBookings,
  onSelectItemId,
  onSelectTier,
  onUpdateFilters,
  onCreateDemoBooking,
  onRemoveDemoBooking,
  onToggleFavorite,
  onNavigate,
}: BookingPageProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('+998 ');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [latestConfirmation, setLatestConfirmation] =
    useState<DemoBooking | null>(null);

  const selectedItem = useMemo(
    () => getItemById(selectedItemId) ?? TRAVEL_CATALOG[0],
    [selectedItemId]
  );

  const nights = calculateNights(filters.checkIn, filters.checkOut);
  const guestMultiplier =
    selectedItem.priceUnit === 'kecha uchun'
      ? Math.max(
          1,
          Math.ceil(
            (filters.guests.adults + filters.guests.children * 0.5) / 2
          )
        )
      : filters.guests.adults + filters.guests.children * 0.65;

  const tierMultiplier =
    selectedTier === 'Lyuks' ? 1.35 : selectedTier === 'Komfort' ? 1.12 : 1;
  const durationFactor =
    selectedItem.priceUnit === 'kecha uchun' ? nights : 1;

  const baseSubtotal = Math.round(
    selectedItem.priceUzs * durationFactor * guestMultiplier
  );
  const tierUpgradeAmount = Math.round(baseSubtotal * (tierMultiplier - 1));
  const totalUzs = baseSubtotal + tierUpgradeAmount;

  const favoriteItems = useMemo(
    () => TRAVEL_CATALOG.filter((item) => favorites.includes(item.id)),
    [favorites]
  );

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (fullName.trim().length < 3) {
      nextErrors.fullName = 'Iltimos, to‘liq ism-sharifingizni kiriting.';
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 9) {
      nextErrors.phone = 'Telefon raqami kamida 9 ta raqamdan iborat bo‘lishi kerak.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'To‘g‘ri elektron pochta manzilini kiriting.';
    }
    if (!filters.checkIn || !filters.checkOut || filters.checkOut < filters.checkIn) {
      nextErrors.dates = 'Ketish sanasi kelish sanasidan keyin bo‘lishi lozim.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const code = `TG-DEMO-${Math.floor(100000 + Math.random() * 900000)}`;
    const newBooking: DemoBooking = {
      id: code,
      itemId: selectedItem.id,
      itemTitle: selectedItem.title,
      itemType: selectedItem.type,
      country: selectedItem.country,
      city: selectedItem.city,
      checkIn: filters.checkIn,
      checkOut: filters.checkOut,
      nights,
      adults: filters.guests.adults,
      children: filters.guests.children,
      tier: selectedTier,
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      notes: notes.trim(),
      totalUzs,
      createdAt: new Date().toLocaleDateString('uz-UZ'),
      isDemo: true,
    };

    onCreateDemoBooking(newBooking);
    setLatestConfirmation(newBooking);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      {/* Header & Explicit Demo Mode Notice */}
      <div className="space-y-4">
        <p className="text-xs font-semibold tracking-wider text-[#134E8E]">
          Sayohatni rejalashtirish
        </p>
        <h1
          className="font-display text-3xl sm:text-4xl font-semibold text-[#0B2545]"
          style={{ textWrap: 'balance' }}
        >
          Demo bron qilish va xarajatlar xulosasi
        </h1>

        <div className="bg-[#F3ECE1] border border-[#D6C7B2] rounded-xl p-4 sm:p-5 flex items-start gap-3">
          <Info className="w-5 h-5 text-[#0B2545] shrink-0 mt-0.5" />
          <div className="text-sm text-[#0B2545] leading-relaxed">
            <strong>Demo rejim eslatmasi:</strong> Ushbu platformada bandlov
            tizimi faqat namoyish va narx hisoblash maqsadida ishlaydi.
            Haqiqiy chiptalar, mehmonxona xonalari yoki onlayn to‘lovlar
            amalga oshirilmaydi.
          </div>
        </div>
      </div>

      {/* Latest Confirmed Demo Receipt */}
      {latestConfirmation && (
        <div
          role="status"
          className="bg-white border border-[#134E8E] rounded-xl p-6 sm:p-8 space-y-4 shadow-sm"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E6DCCB] pb-4">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-[#134E8E] shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-semibold text-[#134E8E] tabular-nums">
                  Demo ariza raqami: {latestConfirmation.id}
                </div>
                <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#0B2545] mt-0.5">
                  Demo bron muvaffaqiyatli yaratildi
                </h2>
              </div>
            </div>
            <span className="text-xs font-semibold text-[#0B2545] bg-[#F3ECE1] border border-[#E6DCCB] px-3 py-1.5 rounded-lg self-start">
              Demo bandlov (haqiqiy to‘lovsiz)
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
            <div>
              <div className="text-xs text-[#64748B]">Tanlangan taklif</div>
              <div className="font-semibold text-[#0B2545] mt-0.5">
                {latestConfirmation.itemTitle}
              </div>
            </div>
            <div>
              <div className="text-xs text-[#64748B]">Sayohat sanalari</div>
              <div className="font-semibold text-[#0B2545] tabular-nums mt-0.5">
                {latestConfirmation.checkIn} — {latestConfirmation.checkOut} (
                {latestConfirmation.nights} kecha)
              </div>
            </div>
            <div>
              <div className="text-xs text-[#64748B]">Sayohatchi va mehmonlar</div>
              <div className="font-semibold text-[#0B2545] mt-0.5">
                {latestConfirmation.fullName} ·{' '}
                {latestConfirmation.adults + latestConfirmation.children} kishi
              </div>
            </div>
            <div>
              <div className="text-xs text-[#64748B]">Taxminiy summa</div>
              <div className="font-semibold text-[#134E8E] tabular-nums mt-0.5">
                {formatUzs(latestConfirmation.totalUzs)}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Split: Form Left + Summary Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-7 bg-white border border-[#E6DCCB] rounded-xl p-6 sm:p-8 space-y-6"
        >
          <h2 className="font-display text-2xl font-semibold text-[#0B2545]">
            1. Sayohat va mehmon ma’lumotlari
          </h2>

          {/* Select destination / hotel / tour */}
          <div>
            <label
              htmlFor="booking-item-select"
              className="block text-xs font-medium text-[#475569] mb-1.5"
            >
              Yo‘nalish, mehmonxona yoki tur paketi (108 ta taklifdan tanlang)
            </label>
            <select
              id="booking-item-select"
              value={selectedItem.id}
              onChange={(e) => onSelectItemId(e.target.value)}
              className="w-full h-11 px-3 text-sm text-[#0B2545] bg-[#FAF9F6] border border-[#E6DCCB] rounded-lg focus:outline-none focus:border-[#134E8E] cursor-pointer"
            >
              {TRAVEL_CATALOG.map((item) => (
                <option key={item.id} value={item.id}>
                  [{item.country}] {item.title} — {formatUzs(item.priceUzs)}
                </option>
              ))}
            </select>
          </div>

          {/* Travel Dates & Guests */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="booking-checkin"
                className="block text-xs font-medium text-[#475569] mb-1.5"
              >
                Kelish sanasi
              </label>
              <input
                id="booking-checkin"
                type="date"
                value={filters.checkIn}
                onChange={(e) => onUpdateFilters({ checkIn: e.target.value })}
                className="w-full h-11 px-3 text-sm text-[#0B2545] bg-[#FAF9F6] border border-[#E6DCCB] rounded-lg tabular-nums focus:outline-none focus:border-[#134E8E]"
              />
            </div>

            <div>
              <label
                htmlFor="booking-checkout"
                className="block text-xs font-medium text-[#475569] mb-1.5"
              >
                Ketish sanasi
              </label>
              <input
                id="booking-checkout"
                type="date"
                value={filters.checkOut}
                min={filters.checkIn}
                onChange={(e) => onUpdateFilters({ checkOut: e.target.value })}
                className="w-full h-11 px-3 text-sm text-[#0B2545] bg-[#FAF9F6] border border-[#E6DCCB] rounded-lg tabular-nums focus:outline-none focus:border-[#134E8E]"
              />
            </div>
          </div>

          {errors.dates && (
            <p className="flex items-center gap-1.5 text-xs text-red-700">
              <AlertCircle className="w-4 h-4 shrink-0" />
              {errors.dates}
            </p>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label
                htmlFor="booking-adults"
                className="block text-xs font-medium text-[#475569] mb-1.5"
              >
                Kattalar soni
              </label>
              <select
                id="booking-adults"
                value={filters.guests.adults}
                onChange={(e) =>
                  onUpdateFilters({
                    guests: {
                      ...filters.guests,
                      adults: Number(e.target.value),
                    },
                  })
                }
                className="w-full h-11 px-3 text-sm text-[#0B2545] bg-[#FAF9F6] border border-[#E6DCCB] rounded-lg tabular-nums cursor-pointer"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                  <option key={n} value={n}>
                    {n} nafar katta
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="booking-children"
                className="block text-xs font-medium text-[#475569] mb-1.5"
              >
                Bolalar soni
              </label>
              <select
                id="booking-children"
                value={filters.guests.children}
                onChange={(e) =>
                  onUpdateFilters({
                    guests: {
                      ...filters.guests,
                      children: Number(e.target.value),
                    },
                  })
                }
                className="w-full h-11 px-3 text-sm text-[#0B2545] bg-[#FAF9F6] border border-[#E6DCCB] rounded-lg tabular-nums cursor-pointer"
              >
                {[0, 1, 2, 3, 4, 5].map((n) => (
                  <option key={n} value={n}>
                    {n} nafar bola
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="booking-tier"
                className="block text-xs font-medium text-[#475569] mb-1.5"
              >
                Xizmat toifasi
              </label>
              <select
                id="booking-tier"
                value={selectedTier}
                onChange={(e) =>
                  onSelectTier(
                    e.target.value as 'Standart' | 'Komfort' | 'Lyuks'
                  )
                }
                className="w-full h-11 px-3 text-sm text-[#0B2545] bg-[#FAF9F6] border border-[#E6DCCB] rounded-lg cursor-pointer"
              >
                <option value="Standart">Standart</option>
                <option value="Komfort">Komfort (+12%)</option>
                <option value="Lyuks">Lyuks (+35%)</option>
              </select>
            </div>
          </div>

          <div className="pt-4 border-t border-[#F0E9DC] space-y-4">
            <h3 className="font-display text-xl font-semibold text-[#0B2545]">
              2. Aloqa ma’lumotlari
            </h3>

            <div>
              <label
                htmlFor="booking-fullname"
                className="block text-xs font-medium text-[#475569] mb-1.5"
              >
                To‘liq ism-sharif (F.I.Sh.)
              </label>
              <input
                id="booking-fullname"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Masalan: Azizbek Karimov"
                className="w-full h-11 px-3 text-sm text-[#0B2545] bg-[#FAF9F6] border border-[#E6DCCB] rounded-lg focus:outline-none focus:border-[#134E8E]"
              />
              {errors.fullName && (
                <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  {errors.fullName}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="booking-phone"
                  className="block text-xs font-medium text-[#475569] mb-1.5"
                >
                  Telefon raqami
                </label>
                <input
                  id="booking-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+998 90 123 45 67"
                  className="w-full h-11 px-3 text-sm text-[#0B2545] bg-[#FAF9F6] border border-[#E6DCCB] rounded-lg tabular-nums focus:outline-none focus:border-[#134E8E]"
                />
                {errors.phone && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    {errors.phone}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="booking-email"
                  className="block text-xs font-medium text-[#475569] mb-1.5"
                >
                  Elektron pochta
                </label>
                <input
                  id="booking-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="azizbek@example.uz"
                  className="w-full h-11 px-3 text-sm text-[#0B2545] bg-[#FAF9F6] border border-[#E6DCCB] rounded-lg focus:outline-none focus:border-[#134E8E]"
                />
                {errors.email && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="booking-notes"
                className="block text-xs font-medium text-[#475569] mb-1.5"
              >
                Qo‘shimcha istaklar (ixtiyoriy)
              </label>
              <textarea
                id="booking-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Xona joylashuvi, aeroport transferi yoki ovqatlanish bo‘yicha eslatmalar..."
                className="w-full p-3 text-sm text-[#0B2545] bg-[#FAF9F6] border border-[#E6DCCB] rounded-lg focus:outline-none focus:border-[#134E8E]"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 px-6 text-sm font-semibold text-white bg-[#0B2545] hover:bg-[#134E8E] rounded-lg transition-colors cursor-pointer"
          >
            Demo bronni tasdiqlash
          </button>
        </form>

        {/* Contiguous Summary Panel */}
        <aside className="lg:col-span-5 lg:sticky lg:top-24 bg-white border border-[#E6DCCB] rounded-xl overflow-hidden">
          <div className="aspect-[16/9] bg-[#F3ECE1]">
            <TravelImage
              src={selectedItem.image}
              alt={selectedItem.title}
              focus={selectedItem.imageFocus}
            />
          </div>

          <div className="p-6 space-y-5">
            <div className="space-y-1.5">
              <div className="text-xs text-[#134E8E] font-medium">
                {getTypeLabel(selectedItem.type)} · {selectedItem.country},{' '}
                {selectedItem.city}
              </div>
              <h2 className="font-display text-xl font-semibold text-[#0B2545]">
                {selectedItem.title}
              </h2>
              <p className="text-xs text-[#64748B]">
                Davomiylik: {selectedItem.duration}
              </p>
            </div>

            <div className="border-t border-b border-[#F0E9DC] py-4 space-y-2.5 text-sm">
              <div className="flex justify-between text-[#475569]">
                <span>Sanalar</span>
                <span className="font-medium text-[#0B2545] tabular-nums">
                  {filters.checkIn} — {filters.checkOut}
                </span>
              </div>
              <div className="flex justify-between text-[#475569]">
                <span>Kechalar soni</span>
                <span className="font-medium text-[#0B2545] tabular-nums">
                  {nights} kecha
                </span>
              </div>
              <div className="flex justify-between text-[#475569]">
                <span>Mehmonlar</span>
                <span className="font-medium text-[#0B2545] tabular-nums">
                  {filters.guests.adults} katta
                  {filters.guests.children > 0
                    ? `, ${filters.guests.children} bola`
                    : ''}
                </span>
              </div>
              <div className="flex justify-between text-[#475569]">
                <span>Xizmat toifasi</span>
                <span className="font-medium text-[#0B2545]">{selectedTier}</span>
              </div>
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-[#475569]">
                <span>Asosiy hisob-kitob</span>
                <span className="tabular-nums text-[#0B2545]">
                  {formatUzs(baseSubtotal)}
                </span>
              </div>
              {tierUpgradeAmount > 0 && (
                <div className="flex justify-between text-[#475569]">
                  <span>{selectedTier} toifasi qo‘shimchasi</span>
                  <span className="tabular-nums text-[#0B2545]">
                    +{formatUzs(tierUpgradeAmount)}
                  </span>
                </div>
              )}
              <div className="flex justify-between items-baseline pt-3 border-t border-[#E6DCCB]">
                <span className="font-semibold text-[#0B2545]">
                  Jami taxminiy summa
                </span>
                <span className="font-display text-2xl font-semibold text-[#134E8E] tabular-nums">
                  {formatUzs(totalUzs)}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <button
                type="button"
                onClick={() => onNavigate(`/yonalish/${selectedItem.slug}`)}
                className="text-xs font-semibold text-[#134E8E] hover:text-[#0B2545] cursor-pointer"
              >
                Manzil tafsilotlarini ko‘rish
              </button>
              <span className="text-xs text-[#64748B]">Demo hisob-kitob</span>
            </div>
          </div>
        </aside>
      </div>

      {/* Saved Favorites & Demo Bookings History */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-6 border-t border-[#E6DCCB]">
        {/* Saved Favorites */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-semibold text-[#0B2545]">
              Sevimli manzillar ({favoriteItems.length})
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('/yonalishlar')}
              className="text-xs font-semibold text-[#134E8E] hover:text-[#0B2545] cursor-pointer"
            >
              Katalogga o‘tish
            </button>
          </div>

          {favoriteItems.length === 0 ? (
            <div className="bg-white border border-[#E6DCCB] rounded-xl p-6 text-sm text-[#475569]">
              Hozircha sevimli manzillar tanlanmagan. Katalogdagi istalgan
              kartochkada yurak belgisini bosing.
            </div>
          ) : (
            <div className="space-y-3">
              {favoriteItems.map((fav) => (
                <div
                  key={fav.id}
                  className="bg-white border border-[#E6DCCB] rounded-xl p-4 flex items-center justify-between gap-4"
                >
                  <div className="min-w-0">
                    <div className="text-xs text-[#475569]">
                      {fav.country} · {fav.city}
                    </div>
                    <div className="text-sm font-semibold text-[#0B2545] truncate">
                      {fav.title}
                    </div>
                    <div className="text-xs font-semibold text-[#134E8E] tabular-nums mt-0.5">
                      {formatUzs(fav.priceUzs)}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onSelectItemId(fav.id)}
                      className="px-3 py-2 text-xs font-semibold text-white bg-[#0B2545] hover:bg-[#134E8E] rounded-lg transition-colors cursor-pointer"
                    >
                      Tanlash
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleFavorite(fav.id)}
                      aria-label="Sevimlilardan olib tashlash"
                      className="w-9 h-9 rounded-lg border border-[#E6DCCB] flex items-center justify-center text-[#0B2545] hover:bg-[#F3ECE1] cursor-pointer"
                    >
                      <Heart className="w-4 h-4" fill="currentColor" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Demo Bookings List */}
        <section className="space-y-4">
          <h2 className="font-display text-xl font-semibold text-[#0B2545]">
            Saqlangan demo bronlar ({demoBookings.length})
          </h2>

          {demoBookings.length === 0 ? (
            <div className="bg-white border border-[#E6DCCB] rounded-xl p-6 text-sm text-[#475569]">
              Hozircha saqlangan demo bronlar mavjud emas. Yuqoridagi forma
              orqali ilk demo arizangizni yarating.
            </div>
          ) : (
            <div className="space-y-3">
              {demoBookings.map((b) => (
                <div
                  key={b.id}
                  className="bg-white border border-[#E6DCCB] rounded-xl p-4 flex items-start justify-between gap-4"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="text-xs text-[#134E8E] font-semibold tabular-nums">
                      {b.id} · Demo bron · {b.createdAt}
                    </div>
                    <div className="text-sm font-semibold text-[#0B2545] truncate">
                      {b.itemTitle}
                    </div>
                    <div className="text-xs text-[#475569] tabular-nums">
                      {b.checkIn} — {b.checkOut} · {b.adults + b.children} kishi ·{' '}
                      <strong className="text-[#0B2545]">
                        {formatUzs(b.totalUzs)}
                      </strong>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemoveDemoBooking(b.id)}
                    aria-label="Demo bronni o'chirish"
                    className="w-9 h-9 rounded-lg border border-[#E6DCCB] flex items-center justify-center text-[#475569] hover:text-red-700 hover:border-red-300 transition-colors cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
