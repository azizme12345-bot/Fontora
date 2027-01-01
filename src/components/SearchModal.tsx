import { useState, useEffect, useRef } from 'react';
import { Font } from '../data/fonts';
import { ensureGoogleFontLoaded } from '../utils/loadGoogleFont';
import { Search, X, ArrowRight } from 'lucide-react';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  fonts: Font[];
  onSelectFont: (font: Font) => void;
}

export function SearchModal({ isOpen, onClose, fonts, onSelectFont }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      const handleEsc = (e: KeyboardEvent) => {
        if (e.key === 'Escape') onClose();
      };
      window.addEventListener('keydown', handleEsc);
      return () => window.removeEventListener('keydown', handleEsc);
    } else {
      setQuery('');
    }
  }, [isOpen, onClose]);

  const filteredFonts =
    query.trim() === ''
      ? fonts.slice(0, 5)
      : fonts.filter(
          (f) =>
            f.name.toLowerCase().includes(query.toLowerCase()) ||
            f.language.toLowerCase().includes(query.toLowerCase()) ||
            f.category.toLowerCase().includes(query.toLowerCase()) ||
            f.tags.some((t) => t.toLowerCase().includes(query.toLowerCase())) ||
            f.description.toLowerCase().includes(query.toLowerCase())
        );

  useEffect(() => {
    if (!isOpen) return;
    filteredFonts.slice(0, 12).forEach((f) => ensureGoogleFontLoaded(f.cssFontFamily));
  }, [isOpen, query, filteredFonts]);

  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-[#18181B]/60 dark:bg-black/70 backdrop-blur-xs flex items-start justify-center pt-16 sm:pt-24 px-4"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search fonts"
        className="fontora-card w-full max-w-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Header */}
        <div className="flex items-center px-5 py-4 border-b border-slate-200 dark:border-[#27272A] gap-3">
          <Search className="w-5 h-5 text-[#4F46E5] dark:text-[#818CF8] shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search fonts by name, language, or category"
            placeholder="Search fonts by name, language (Urdu, Arabic, etc.), or category..."
            className="w-full bg-transparent text-[#18181B] dark:text-zinc-100 placeholder:text-slate-400 dark:placeholder:text-zinc-500 text-base font-medium focus:outline-hidden"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1.5 text-slate-400 hover:text-[#18181B] dark:hover:text-slate-200 hover:bg-[#FAFAFA] dark:hover:bg-[#18181B] rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results List */}
        <div className="h-[60vh] overflow-y-auto p-4 space-y-2">
          <div className="text-xs font-semibold text-slate-500 dark:text-zinc-400 px-3 py-1 flex items-center justify-between">
            <span>{query.trim() === '' ? 'Popular Recommendations' : `Matching Results (${filteredFonts.length})`}</span>
            <span className="text-[11px] text-slate-400 dark:text-zinc-500">Instant Search</span>
          </div>

          {filteredFonts.length === 0 ? (
            <div className="py-12 text-center text-slate-500 dark:text-zinc-400">
              <p className="font-medium text-base text-[#18181B] dark:text-zinc-200">No fonts found matching "{query}"</p>
              <p className="text-xs text-slate-400 dark:text-zinc-500 mt-1">Try searching for "Nastaleeq", "Arabic", "Serif", or "Poppins"</p>
            </div>
          ) : (
            filteredFonts.map((font) => {
              const isRTL = font.language === 'Urdu' || font.language === 'Arabic';
              return (
                <button
                  key={font.id}
                  type="button"
                  onClick={() => {
                    onSelectFont(font);
                    onClose();
                  }}
                  className="w-full text-left group flex items-center justify-between p-3.5 rounded-lg hover:bg-[#FAFAFA] dark:hover:bg-[#18181B] border border-transparent hover:border-[#4F46E5]/30 cursor-pointer transition-colors"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-1.5 text-xs font-medium">
                      <span className="text-[#4F46E5] dark:text-[#818CF8] font-semibold">
                        {font.language}
                      </span>
                      <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">·</span>
                      <span className="text-slate-500 dark:text-zinc-400">
                        {font.category}
                      </span>
                    </div>
                    <div className="font-bold text-[#18181B] dark:text-zinc-100 group-hover:text-[#4F46E5] dark:group-hover:text-[#818CF8] transition-colors text-base">
                      {font.name}
                    </div>
                    <p
                      dir={isRTL ? 'rtl' : 'ltr'}
                      className={`text-sm text-slate-600 dark:text-zinc-300 leading-loose ${isRTL ? 'text-right' : 'text-left'}`}
                      style={{ fontFamily: font.cssFontFamily }}
                    >
                      {font.previewText}
                    </p>
                  </div>
                  <div className="pl-4 flex items-center text-slate-400 dark:text-zinc-500 group-hover:text-[#4F46E5] dark:group-hover:text-[#818CF8] transition-colors shrink-0">
                    <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Footer info */}
        <div className="bg-[#FAFAFA] dark:bg-[#18181B] px-5 py-3 border-t border-slate-200 dark:border-[#27272A] flex items-center justify-between text-xs text-slate-500 dark:text-zinc-400">
          <span>Press ESC to close</span>
          <span>Multilingual Font Directory</span>
        </div>
      </div>
    </div>
  );
}
