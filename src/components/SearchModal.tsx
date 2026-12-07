import { useState, useEffect, useRef } from 'react';
import { Font } from '../data/fonts';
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

  if (!isOpen) return null;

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

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-[#0A2540]/60 dark:bg-black/70 backdrop-blur-xs flex items-start justify-center pt-16 sm:pt-24 px-4"
    >
      <div
        className="fontora-card w-full max-w-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Header */}
        <div className="flex items-center px-5 py-4 border-b border-slate-200 dark:border-[#1B3552] gap-3">
          <Search className="w-5 h-5 text-[#0070F3] dark:text-[#60A5FA] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search fonts by name, language (Urdu, Arabic, etc.), or category..."
            className="w-full bg-transparent text-[#0A2540] dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 text-base font-medium focus:outline-hidden"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1.5 text-slate-400 hover:text-[#0A2540] dark:hover:text-slate-200 hover:bg-[#F7F9FC] dark:hover:bg-[#102A45] rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results List */}
        <div className="h-[60vh] overflow-y-auto p-4 space-y-2">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 px-3 py-1 flex items-center justify-between">
            <span>{query.trim() === '' ? 'Popular Recommendations' : `Matching Results (${filteredFonts.length})`}</span>
            <span className="text-[11px] text-slate-400 dark:text-slate-500">Instant Search</span>
          </div>

          {filteredFonts.length === 0 ? (
            <div className="py-12 text-center text-slate-500 dark:text-slate-400">
              <p className="font-medium text-base text-[#0A2540] dark:text-slate-200">No fonts found matching "{query}"</p>
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">Try searching for "Nastaleeq", "Arabic", "Serif", or "Poppins"</p>
            </div>
          ) : (
            filteredFonts.map((font) => (
              <div
                key={font.id}
                onClick={() => {
                  onSelectFont(font);
                  onClose();
                }}
                className="group flex items-center justify-between p-3.5 rounded-lg hover:bg-[#F7F9FC] dark:hover:bg-[#102A45] border border-transparent hover:border-[#0070F3]/30 cursor-pointer transition-colors"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-1.5 text-xs font-medium">
                    <span className="text-[#0070F3] dark:text-[#60A5FA] font-semibold">
                      {font.language}
                    </span>
                    <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">·</span>
                    <span className="text-slate-500 dark:text-slate-400">
                      {font.category}
                    </span>
                  </div>
                  <h4 className="font-bold text-[#0A2540] dark:text-slate-100 group-hover:text-[#0070F3] dark:group-hover:text-[#60A5FA] transition-colors text-base">
                    {font.name}
                  </h4>
                  <p
                    className="text-sm text-slate-600 dark:text-slate-300 leading-loose"
                    style={{ fontFamily: font.cssFontFamily }}
                  >
                    {font.previewText}
                  </p>
                </div>
                <div className="pl-4 flex items-center text-slate-400 dark:text-slate-500 group-hover:text-[#0070F3] dark:group-hover:text-[#60A5FA] transition-colors shrink-0">
                  <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer info */}
        <div className="bg-[#F7F9FC] dark:bg-[#08192B] px-5 py-3 border-t border-slate-200 dark:border-[#1B3552] flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <span>Press ESC to close</span>
          <span>Multilingual Font Directory</span>
        </div>
      </div>
    </div>
  );
}
