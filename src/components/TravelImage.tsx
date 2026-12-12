import { useState } from 'react';
import { Compass } from 'lucide-react';
import { ImageFocus } from '../types/travel';
import { getObjectPositionClass } from '../utils/format';

interface TravelImageProps {
  src: string;
  alt: string;
  focus?: ImageFocus;
  className?: string;
}

export function TravelImage({
  src,
  alt,
  focus = 'center',
  className = '',
}: TravelImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0B2545] via-[#134E8E] to-[#D6C7B2] text-white p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Compass className="w-8 h-8 mb-2 opacity-80" strokeWidth={1.5} />
        <span className="text-xs font-medium tracking-wide opacity-90 max-w-[18rem] line-clamp-2">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      className={`w-full h-full object-cover ${getObjectPositionClass(focus)} ${className}`}
    />
  );
}
