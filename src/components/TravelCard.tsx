import { Heart, ArrowUpRight, Star } from 'lucide-react';
import { TravelItem } from '../types/travel';
import { formatUzs, getTypeLabel } from '../utils/format';
import { TravelImage } from './TravelImage';

interface TravelCardProps {
  item: TravelItem;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onOpenDetail: (slug: string) => void;
}

export function TravelCard({
  item,
  isFavorite,
  onToggleFavorite,
  onOpenDetail,
}: TravelCardProps) {
  return (
    <article className="group bg-white border border-[#E6DCCB] rounded-xl overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#C5B49A]">
      <div className="relative aspect-[4/3] bg-[#F3ECE1] overflow-hidden">
        <a
          href={`/yonalish/${item.slug}`}
          onClick={(e) => {
            e.preventDefault();
            onOpenDetail(item.slug);
          }}
          className="block w-full h-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#134E8E]"
        >
          <TravelImage
            src={item.image}
            alt={`${item.title} — ${item.city}, ${item.country}`}
            focus={item.imageFocus}
            className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </a>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(item.id);
          }}
          aria-pressed={isFavorite}
          aria-label={
            isFavorite
              ? `${item.title} sevimlilardan olib tashlash`
              : `${item.title} sevimlilarga qo'shish`
          }
          className={`absolute top-3 right-3 w-10 h-10 rounded-lg flex items-center justify-center transition-colors duration-150 cursor-pointer backdrop-blur-sm ${
            isFavorite
              ? 'bg-[#0B2545] text-white'
              : 'bg-white/90 text-[#0B2545] hover:bg-white'
          }`}
        >
          <Heart
            className="w-4 h-4"
            fill={isFavorite ? 'currentColor' : 'none'}
            strokeWidth={1.8}
          />
        </button>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2">
          {/* Zero-pill clean inline metadata */}
          <div className="flex items-center gap-1.5 text-xs text-[#475569] truncate">
            <span className="font-medium text-[#134E8E]">{getTypeLabel(item.type)}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">
              {item.country}, {item.city}
            </span>
          </div>

          <h3 className="font-display text-lg font-semibold text-[#0B2545] leading-snug line-clamp-2">
            <a
              href={`/yonalish/${item.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onOpenDetail(item.slug);
              }}
              className="hover:text-[#134E8E] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#134E8E]"
            >
              {item.title}
            </a>
          </h3>

          <p className="text-sm text-[#475569] leading-relaxed line-clamp-2">
            {item.shortDescription}
          </p>
        </div>

        <div className="pt-3.5 border-t border-[#F0E9DC] flex items-end justify-between gap-3">
          <div>
            <div className="text-[11px] text-[#64748B]">{item.duration}</div>
            <div className="text-base font-semibold text-[#0B2545] tabular-nums">
              {formatUzs(item.priceUzs)}
              <span className="text-xs font-normal text-[#64748B] ml-1">
                / {item.priceUnit}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B2545] tabular-nums">
              <Star className="w-3.5 h-3.5 text-[#134E8E]" fill="currentColor" />
              {item.rating.toFixed(1)}
            </span>
            <button
              type="button"
              onClick={() => onOpenDetail(item.slug)}
              aria-label={`${item.title} tafsilotlari`}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#134E8E] hover:text-[#0B2545] transition-colors cursor-pointer whitespace-nowrap"
            >
              Batafsil
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
