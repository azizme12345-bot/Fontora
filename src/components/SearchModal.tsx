import { useState, useEffect, useRef } from 'react';
import { Font } from '../data/fonts';
import { Search, X, ArrowRight, Sparkles } from 'lucide-react';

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

  if (!isOpen) return null;

  const filteredFonts = query.trim() === ''
    ? fonts.slice(0, 5)
    : fonts.filter((f) =>
        f.name.toLowerCase().includes(query.toLowerCase()) ||
        f.language.toLowerCase().includes(query.toLowerCase()) ||
        f.category.toLowerCase().includes(query.toLowerCase()) ||
        f.tags.some((t) => t.toLowerCase().includes(query.toLowerCase())) ||
        f.description.toLowerCase().includes(query.toLowerCase())
      );

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-neutral-950/70 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-24 px-4"
    >
      <div
        className="bg-white dark:bg-neutral-900 w-full max-w-2xl rounded-3xl shadow-2xl border border-neutral-200 dark:border-neutral-800 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Header */}
        <div className="flex items-center px-6 py-4 border-b border-neutral-200 dark:border-neutral-800 gap-3">
          <Search className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search fonts by name, language (Urdu, Arabic, etc.), or category..."
            className="w-full bg-transparent text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 dark:placeholder:text-neutral-500 text-base sm:text-lg font-medium focus:outline-hidden"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1.5 text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-xl transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results List */}
        <div className="h-[60vh] overflow-y-auto p-4 space-y-2">
          <div className="text-xs font-semibold text-neutral-500 dark:text-neutral-400 px-3 py-1 uppercase tracking-wider flex items-center justify-between">
            <span>{query.trim() === '' ? 'Popular Recommendations' : `Matching Results (${filteredFonts.length})`}</span>
            <span className="flex items-center gap-1 text-[10px] text-neutral-400 dark:text-neutral-500">
              <Sparkles className="w-3 h-3 text-indigo-500 dark:text-indigo-400" /> Instant Search
            </span>
          </div>

          {filteredFonts.length === 0 ? (
            <div className="py-12 text-center text-neutral-500 dark:text-neutral-400">
              <p className="font-medium text-base text-neutral-800 dark:text-neutral-200">No fonts found matching "{query}"</p>
              <p className="text-xs text-neutral-400 dark:text-neutral-500 mt-1">Try searching for "Nastaleeq", "Arabic", "Serif", or "Poppins"</p>
            </div>
          ) : (
            filteredFonts.map((font) => (
              <div
                key={font.id}
                onClick={() => {
                  onSelectFont(font);
                  onClose();
                }}
                className="group flex items-center justify-between p-3.5 rounded-2xl hover:bg-indigo-50/70 dark:hover:bg-indigo-950/50 border border-transparent hover:border-indigo-200/80 dark:hover:border-indigo-800/70 cursor-pointer transition-all"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-1.5 text-[11px] font-medium">
                    <span className="text-indigo-700 dark:text-indigo-300 font-semibold">
                      {font.language}
                    </span>
                    <span className="text-neutral-300 dark:text-neutral-600" aria-hidden="true">·</span>
                    <span className="text-neutral-600 dark:text-neutral-400">
                      {font.category}
                    </span>
                  </div>
                  <h4 className="font-bold text-neutral-900 dark:text-neutral-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors text-base">
                    {font.name}
                  </h4>
                  <p
                    className="text-sm text-neutral-600 dark:text-neutral-300 leading-loose"
                    style={{ fontFamily: font.cssFontFamily }}
                  >
                    {font.previewText}
                  </p>
                </div>
                <div className="pl-4 flex items-center text-neutral-400 dark:text-neutral-500 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors shrink-0">
                  <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer info */}
        <div className="bg-neutral-50 dark:bg-neutral-950 px-6 py-3 border-t border-neutral-200 dark:border-neutral-800 flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400">
          <span>Press ESC to close</span>
          <span>Multilingual Font Directory</span>
        </div>
      </div>
    </div>
  );
}
