import { CatalogType, ImageFocus } from '../types/travel';

export const IMAGES = {
  uzbekistan: '/src/assets/images/hero_uzbekistan_samarkand_1797049618487.jpg',
  maldives: '/src/assets/images/dest_maldives_lagoon_1797049619532.jpg',
  turkey: '/src/assets/images/dest_turkey_cappadocia_1797049619661.jpg',
  europe: '/src/assets/images/dest_europe_coastal_alps_1797049620132.jpg',
  asia: '/src/assets/images/dest_asia_kyoto_pavilion_1797049620715.jpg',
  dubai: '/src/assets/images/dest_dubai_desert_oasis_1797049620397.jpg',
} as const;

export function formatUzs(amount: number): string {
  return `${Math.round(amount).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} UZS`;
}

export function getTypeLabel(type: CatalogType): string {
  switch (type) {
    case 'destination':
      return "Yo'nalish";
    case 'hotel':
      return 'Mehmonxona';
    case 'tour':
      return 'Tur paketi';
  }
}

export function getObjectPositionClass(focus: ImageFocus): string {
  switch (focus) {
    case 'left':
      return 'object-left';
    case 'right':
      return 'object-right';
    case 'top':
      return 'object-top';
    case 'bottom':
      return 'object-bottom';
    default:
      return 'object-center';
  }
}

export function calculateNights(checkIn: string, checkOut: string): number {
  if (!checkIn || !checkOut) return 4;
  const start = new Date(checkIn);
  const end = new Date(checkOut);
  const diff = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  return diff > 0 && diff <= 30 ? diff : 4;
}

export function getDefaultDates(): { checkIn: string; checkOut: string } {
  const start = new Date();
  start.setDate(start.getDate() + 14);
  const end = new Date(start);
  end.setDate(end.getDate() + 5);
  return {
    checkIn: start.toISOString().split('T')[0],
    checkOut: end.toISOString().split('T')[0],
  };
}
