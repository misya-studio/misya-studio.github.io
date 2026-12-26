import { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  fallbackBg?: string;
}

export function SafeImage({
  src,
  alt,
  className = 'w-full h-full object-contain',
  fallbackLabel,
  fallbackBg = 'bg-sky-50 text-sky-600',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center rounded-2xl ${fallbackBg} ${className}`}
        role="img"
        aria-label={alt}
      >
        <Sparkles className="w-8 h-8" />
        {fallbackLabel && <span className="mt-1 text-xs font-semibold">{fallbackLabel}</span>}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
