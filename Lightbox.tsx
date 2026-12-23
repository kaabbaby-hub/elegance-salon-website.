import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryItem } from '../data/gallery';
import { MediaFrame } from './MediaFrame';

interface LightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function Lightbox({ items, activeIndex, onClose, onNavigate }: LightboxProps) {
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        onNavigate((activeIndex + 1) % items.length);
      } else if (e.key === 'ArrowLeft') {
        onNavigate((activeIndex - 1 + items.length) % items.length);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, activeIndex, items.length, onClose, onNavigate]);

  if (!isOpen || activeIndex === null) return null;

  const item = items[activeIndex];

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#0C0C0C]/95 p-4 backdrop-blur-sm sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col gap-5"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4 border-b border-[#F5F1E9]/12 pb-3">
          <div className="flex items-center gap-3 text-xs tracking-[0.12em] text-[#B8B0A4]">
            <span className="text-[#C5A16E] uppercase">{item.category}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {activeIndex + 1} / {items.length}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#F5F1E9]/20 text-[#F5F1E9] transition-colors hover:border-[#B58A56] hover:text-[#C5A16E]"
            aria-label="Close image viewer"
          >
            <X className="h-5 w-5" strokeWidth={1.6} />
          </button>
        </div>

        {/* Image frame */}
        <div className="relative flex min-h-0 flex-1 items-center justify-center">
          <MediaFrame
            src={item.image}
            alt={item.alt}
            className="max-h-[68vh] w-full border border-[#F5F1E9]/10"
            imgClassName="max-h-[68vh] w-full object-contain bg-[#0C0C0C]"
            eager
          />

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => onNavigate((activeIndex - 1 + items.length) % items.length)}
                className="absolute left-3 inline-flex h-11 w-11 items-center justify-center border border-[#F5F1E9]/20 bg-[#0C0C0C]/80 text-[#F5F1E9] transition-colors hover:border-[#B58A56] hover:text-[#C5A16E]"
                aria-label="Previous image"
              >
                <ChevronLeft className="h-5 w-5" strokeWidth={1.6} />
              </button>
              <button
                type="button"
                onClick={() => onNavigate((activeIndex + 1) % items.length)}
                className="absolute right-3 inline-flex h-11 w-11 items-center justify-center border border-[#F5F1E9]/20 bg-[#0C0C0C]/80 text-[#F5F1E9] transition-colors hover:border-[#B58A56] hover:text-[#C5A16E]"
                aria-label="Next image"
              >
                <ChevronRight className="h-5 w-5" strokeWidth={1.6} />
              </button>
            </>
          )}
        </div>

        {/* Caption */}
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h3 className="font-serif text-2xl font-medium text-[#F5F1E9]">{item.title}</h3>
            <p className="mt-1 text-sm text-[#B8B0A4]">{item.caption}</p>
          </div>
          <p className="shrink-0 text-[11px] tracking-wide text-[#8D8579]">
            Illustrative preview photograph
          </p>
        </div>
      </div>
    </div>
  );
}
