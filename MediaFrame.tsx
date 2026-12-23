import { useState } from 'react';
import { Scissors } from 'lucide-react';

interface MediaFrameProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  eager?: boolean;
  children?: React.ReactNode;
}

export function MediaFrame({
  src,
  alt,
  className = '',
  imgClassName = '',
  eager = false,
  children,
}: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#151515] ${className}`}>
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          fetchPriority={eager ? 'high' : 'auto'}
          decoding={eager ? 'sync' : 'async'}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      ) : (
        <div
          className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#1C1C1C] via-[#151515] to-[#0C0C0C] p-6 text-center"
          role="img"
          aria-label={alt}
        >
          <Scissors className="h-6 w-6 text-[#B58A56]/70" strokeWidth={1.5} />
          <span className="max-w-[240px] text-xs tracking-wide text-[#B8B0A4]">{alt}</span>
        </div>
      )}
      {children}
    </div>
  );
}
