import {useState} from 'react';
import {Leaf} from 'lucide-react';

interface ResilientImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'TYGN-I Field Program',
  fallbackSubtitle = 'Making Nigeria Greater',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#F2F7F4] border border-[#D8E6DE] text-center p-6 ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-12 h-12 rounded-xl bg-[#006B3F] text-white flex items-center justify-center mb-3">
          <Leaf className="w-6 h-6" aria-hidden="true" />
        </div>
        <p className="font-display font-semibold text-base text-[#0B2318]">
          {fallbackTitle}
        </p>
        <p className="text-xs text-[#526D5E] mt-1">{fallbackSubtitle}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
