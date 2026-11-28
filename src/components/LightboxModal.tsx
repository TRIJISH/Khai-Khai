import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { PalaceImage } from './AlponaMotifs';
import { JaminiRoySvgCanvas, type JaminiArtworkVariant } from './JaminiRoyArtworks';

export interface LightboxItem {
  title: string;
  caption: string;
  imageSrc?: string;
  svgVariant?: JaminiArtworkVariant;
}

interface LightboxModalProps {
  item: LightboxItem | null;
  onClose: () => void;
}

export function LightboxModal({ item, onClose }: LightboxModalProps) {
  useEffect(() => {
    if (!item) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#171412]/95 flex items-center justify-center p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
    >
      <div
        className="relative max-w-4xl w-full bg-[#171412] border border-[#C89B36] p-4 md:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <h3 className="font-serif text-xl md:text-2xl text-[#C89B36]">
              {item.title}
            </h3>
            <p className="text-sm text-[#F5EBD7]/85 mt-1 leading-relaxed">
              {item.caption}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close full-screen preview"
            className="min-w-[44px] min-h-[44px] flex items-center justify-center border border-[#C89B36]/60 text-[#F5EBD7] hover:bg-[#C89B36] hover:text-[#171412] transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="w-full max-h-[72vh] overflow-hidden flex items-center justify-center bg-[#171412] border border-[#C89B36]/30">
          {item.imageSrc ? (
            <PalaceImage
              src={item.imageSrc}
              alt={item.title}
              className="max-h-[70vh] w-auto object-contain mx-auto"
              loading="eager"
            />
          ) : (
            item.svgVariant && (
              <div className="h-[64vh] aspect-[3/4]">
                <JaminiRoySvgCanvas variant={item.svgVariant} />
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}
