import { useState, useRef, useEffect } from 'react';
import { Search, MapPin, Calendar, Users, Minus, Plus } from 'lucide-react';
import { CountryFilterKey, GuestSelection } from '../types/travel';
import { COUNTRY_FILTERS } from '../data/catalog';

interface SearchBarProps {
  query: string;
  country: CountryFilterKey;
  checkIn: string;
  checkOut: string;
  guests: GuestSelection;
  onQueryChange: (q: string) => void;
  onCountryChange: (c: CountryFilterKey) => void;
  onDatesChange: (checkIn: string, checkOut: string) => void;
  onGuestsChange: (guests: GuestSelection) => void;
  onSubmit: () => void;
  compact?: boolean;
}

export function SearchBar({
  query,
  country,
  checkIn,
  checkOut,
  guests,
  onQueryChange,
  onCountryChange,
  onDatesChange,
  onGuestsChange,
  onSubmit,
  compact = false,
}: SearchBarProps) {
  const [guestMenuOpen, setGuestMenuOpen] = useState(false);
  const guestRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (guestRef.current && !guestRef.current.contains(event.target as Node)) {
        setGuestMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const totalGuests = guests.adults + guests.children;

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setGuestMenuOpen(false);
    onSubmit();
  };

  return (
    <form
      onSubmit={handleFormSubmit}
      className={`bg-white border border-[#E6DCCB] rounded-xl ${
        compact ? 'p-3' : 'p-4 sm:p-5 shadow-lg shadow-[#0B2545]/10'
      }`}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-end">
        {/* Destination query */}
        <div className="lg:col-span-3">
          <label
            htmlFor="travel-search-input"
            className="block text-xs font-medium text-[#475569] mb-1.5"
          >
            Yo‘nalish yoki mehmonxona
          </label>
          <div className="relative">
            <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="travel-search-input"
              type="text"
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              placeholder="Samarqand, Kapadokiya, Maldiv..."
              className="w-full h-11 pl-9 pr-3 text-sm text-[#0B2545] bg-[#FAF9F6] border border-[#E6DCCB] rounded-lg focus:outline-none focus:border-[#134E8E] focus:bg-white transition-colors"
            />
          </div>
        </div>

        {/* Country select */}
        <div className="lg:col-span-2">
          <label
            htmlFor="travel-country-select"
            className="block text-xs font-medium text-[#475569] mb-1.5"
          >
            Davlat
          </label>
          <div className="relative">
            <MapPin className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <select
              id="travel-country-select"
              value={country}
              onChange={(e) => onCountryChange(e.target.value as CountryFilterKey)}
              className="w-full h-11 pl-9 pr-3 text-sm text-[#0B2545] bg-[#FAF9F6] border border-[#E6DCCB] rounded-lg focus:outline-none focus:border-[#134E8E] focus:bg-white transition-colors cursor-pointer"
            >
              {COUNTRY_FILTERS.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Check-in / Check-out Dates */}
        <div className="sm:col-span-2 lg:col-span-3 grid grid-cols-2 gap-2">
          <div>
            <label
              htmlFor="travel-checkin"
              className="block text-xs font-medium text-[#475569] mb-1.5"
            >
              Kelish sanasi
            </label>
            <div className="relative">
              <Calendar className="w-3.5 h-3.5 text-[#64748B] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none hidden sm:block" />
              <input
                id="travel-checkin"
                type="date"
                value={checkIn}
                onChange={(e) => onDatesChange(e.target.value, checkOut)}
                className="w-full h-11 px-2.5 sm:pl-8 text-xs sm:text-sm text-[#0B2545] bg-[#FAF9F6] border border-[#E6DCCB] rounded-lg tabular-nums focus:outline-none focus:border-[#134E8E] focus:bg-white"
              />
            </div>
          </div>
          <div>
            <label
              htmlFor="travel-checkout"
              className="block text-xs font-medium text-[#475569] mb-1.5"
            >
              Ketish sanasi
            </label>
            <input
              id="travel-checkout"
              type="date"
              value={checkOut}
              min={checkIn}
              onChange={(e) => onDatesChange(checkIn, e.target.value)}
              className="w-full h-11 px-2.5 text-xs sm:text-sm text-[#0B2545] bg-[#FAF9F6] border border-[#E6DCCB] rounded-lg tabular-nums focus:outline-none focus:border-[#134E8E] focus:bg-white"
            />
          </div>
        </div>

        {/* Guest selector */}
        <div className="lg:col-span-2 relative" ref={guestRef}>
          <label className="block text-xs font-medium text-[#475569] mb-1.5">
            Mehmonlar
          </label>
          <button
            type="button"
            onClick={() => setGuestMenuOpen((o) => !o)}
            aria-expanded={guestMenuOpen}
            className="w-full h-11 px-3 flex items-center justify-between text-sm text-[#0B2545] bg-[#FAF9F6] border border-[#E6DCCB] rounded-lg hover:border-[#134E8E] transition-colors cursor-pointer"
          >
            <span className="inline-flex items-center gap-2 truncate">
              <Users className="w-4 h-4 text-[#64748B] shrink-0" />
              <span className="tabular-nums truncate">
                {totalGuests} kishi ({guests.adults} katta
                {guests.children > 0 ? `, ${guests.children} bola` : ''})
              </span>
            </span>
          </button>

          {guestMenuOpen && (
            <div className="absolute left-0 right-0 sm:w-64 mt-2 p-4 bg-white border border-[#E6DCCB] rounded-xl shadow-xl z-30 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-semibold text-[#0B2545]">Kattalar</div>
                  <div className="text-xs text-[#64748B]">12 yoshdan yuqori</div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      onGuestsChange({
                        ...guests,
                        adults: Math.max(1, guests.adults - 1),
                      })
                    }
                    aria-label="Kattalar sonini kamaytirish"
                    className="w-8 h-8 rounded-lg border border-[#E6DCCB] flex items-center justify-center text-[#0B2545] hover:bg-[#F3ECE1] cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-6 text-center text-sm font-semibold tabular-nums">
                    {guests.adults}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onGuestsChange({
                        ...guests,
                        adults: Math.min(10, guests.adults + 1),
                      })
                    }
                    aria-label="Kattalar sonini oshirish"
                    className="w-8 h-8 rounded-lg border border-[#E6DCCB] flex items-center justify-center text-[#0B2545] hover:bg-[#F3ECE1] cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-semibold text-[#0B2545]">Bolalar</div>
                  <div className="text-xs text-[#64748B]">2–11 yosh</div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      onGuestsChange({
                        ...guests,
                        children: Math.max(0, guests.children - 1),
                      })
                    }
                    aria-label="Bolalar sonini kamaytirish"
                    className="w-8 h-8 rounded-lg border border-[#E6DCCB] flex items-center justify-center text-[#0B2545] hover:bg-[#F3ECE1] cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-6 text-center text-sm font-semibold tabular-nums">
                    {guests.children}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onGuestsChange({
                        ...guests,
                        children: Math.min(8, guests.children + 1),
                      })
                    }
                    aria-label="Bolalar sonini oshirish"
                    className="w-8 h-8 rounded-lg border border-[#E6DCCB] flex items-center justify-center text-[#0B2545] hover:bg-[#F3ECE1] cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setGuestMenuOpen(false)}
                className="w-full py-2 text-xs font-semibold text-white bg-[#0B2545] hover:bg-[#134E8E] rounded-lg transition-colors cursor-pointer"
              >
                Tasdiqlash
              </button>
            </div>
          )}
        </div>

        {/* Submit button */}
        <div className="lg:col-span-2">
          <button
            type="submit"
            className="w-full h-11 px-5 text-sm font-semibold text-white bg-[#134E8E] hover:bg-[#0B2545] rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#134E8E]"
          >
            Izlash
          </button>
        </div>
      </div>
    </form>
  );
}
