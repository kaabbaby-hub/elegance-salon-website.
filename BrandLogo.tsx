import { BUSINESS } from '../data/business';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_MAP = {
  sm: 'h-10 w-10',
  md: 'h-12 w-12',
  lg: 'h-16 w-16',
};

/**
 * Renders the official Elegance Salon circular logo preserving original
 * appearance, proportions, and colours without alteration or distortion.
 */
export function BrandLogo({ size = 'md', className = '' }: BrandLogoProps) {
  return (
    <div
      className={`${SIZE_MAP[size]} shrink-0 overflow-hidden rounded-full bg-white ring-1 ring-[#B58A56]/35 ${className}`}
    >
      <img
        src={BUSINESS.logoUrl}
        alt="Elegance Salon official logo"
        referrerPolicy="no-referrer"
        className="h-full w-full object-cover"
      />
    </div>
  );
}
