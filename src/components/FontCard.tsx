import { useState } from 'react';
import { Font } from '../data/fonts';
import { Heart, Download, ArrowRight, Check } from 'lucide-react';

interface FontCardProps {
  font: Font;
  isFavorite: boolean;
  onToggleFavorite: (fontId: string, e: React.MouseEvent) => void;
  onSelectFont: (font: Font) => void;
  onDownload: (font: Font, e: React.MouseEvent) => void;
}

export function FontCard({
  font,
  isFavorite,
  onToggleFavorite,
  onSelectFont,
  onDownload,
}: FontCardProps) {
  const [downloaded, setDownloaded] = useState(false);

  const handleCardClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onSelectFont(font);
  };

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleFavorite(font.id, e);
  };

  const handleDownloadClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    setDownloaded(true);
    onDownload(font, e);
    setTimeout(() => setDownloaded(false), 2500);
  };

  const isRTL = font.language === 'Urdu' || font.language === 'Arabic';
  const detailUrl = `/fonts/${font.slug}`;

  return (
    <div
      onClick={handleCardClick}
      className="group bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-200/90 dark:border-neutral-800 shadow-sm hover:shadow-xl hover:shadow-indigo-950/5 dark:hover:shadow-black/50 hover:-translate-y-1 transition-all duration-200 flex flex-col overflow-hidden cursor-pointer hover:border-indigo-300/90 dark:hover:border-indigo-500/60 text-left"
    >
      {/* Compact Card Header */}
      <div className="px-3.5 py-3 sm:px-4 sm:py-3.5 flex items-start justify-between gap-2.5 border-b border-neutral-100 dark:border-neutral-800/90 bg-neutral-50/70 dark:bg-neutral-900/90">
        <div className="min-w-0 space-y-0.5">
          <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11px] font-medium leading-tight">
            <span className="text-indigo-700 dark:text-indigo-300 font-semibold">
              {font.language}
            </span>
            <span className="text-neutral-300 dark:text-neutral-600" aria-hidden="true">·</span>
            <span className="text-neutral-600 dark:text-neutral-400 truncate max-w-[120px] sm:max-w-none">
              {font.category}
            </span>
            <span className="text-neutral-300 dark:text-neutral-600" aria-hidden="true">·</span>
            <span className="text-neutral-500 dark:text-neutral-400 font-mono text-[10px]">
              {font.fontFormat}
            </span>
          </div>
          <h3 className="font-bold text-neutral-900 dark:text-neutral-50 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors text-sm sm:text-base truncate">
            <a
              href={detailUrl}
              onClick={handleCardClick}
              className="hover:underline focus-visible:outline-hidden"
            >
              {font.name}
            </a>
          </h3>
        </div>

        <button
          type="button"
          onClick={handleFavoriteClick}
          className={`p-1.5 sm:p-2 rounded-lg sm:rounded-xl transition-all duration-200 cursor-pointer shrink-0 ${
            isFavorite
              ? 'bg-rose-50 text-rose-600 border border-rose-200/80 dark:bg-rose-950/70 dark:text-rose-400 dark:border-rose-800/70'
              : 'bg-white text-neutral-400 hover:text-rose-500 hover:bg-rose-50 border border-neutral-200/90 dark:bg-neutral-800 dark:border-neutral-700 dark:text-neutral-400 dark:hover:text-rose-400 dark:hover:bg-rose-950/60'
          }`}
          title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          aria-label={isFavorite ? `Remove ${font.name} from favorites` : `Save ${font.name} to favorites`}
        >
          <Heart className={`w-4 h-4 ${isFavorite ? 'fill-rose-500 text-rose-500' : ''}`} />
        </button>
      </div>

      {/* Font Live Preview Box (Non-overlapping layout sized for 5-word previews) */}
      <div className="px-4 py-3.5 sm:px-5 sm:py-4 bg-white dark:bg-neutral-950/90 flex-1 flex flex-col justify-between gap-2 min-h-[116px] sm:min-h-[128px] border-b border-neutral-100 dark:border-neutral-800/90">
        <div
          className={`w-full my-auto py-1 text-[17px] sm:text-xl text-neutral-800 dark:text-neutral-100 transition-colors break-words ${
            isRTL ? 'text-right leading-[2.3]' : 'text-left leading-[2.1]'
          }`}
          dir={isRTL ? 'rtl' : 'ltr'}
          style={{ fontFamily: font.cssFontFamily }}
        >
          {font.previewText}
        </div>

        <div className="flex items-center justify-between gap-2 pt-0.5 text-[10px] text-neutral-400 dark:text-neutral-500 font-mono tabular-nums">
          <span className="truncate">{font.designer}</span>
          <span className="shrink-0">
            {font.fileSize} · {font.weights.length} {font.weights.length === 1 ? 'style' : 'styles'}
          </span>
        </div>
      </div>

      {/* Compact Mobile-Friendly Card Footer */}
      <div
        className="px-3.5 py-2.5 sm:px-4 sm:py-3 bg-white dark:bg-neutral-900 flex items-center justify-between gap-2"
        onClick={(e) => e.stopPropagation()}
      >
        <a
          href={detailUrl}
          onClick={handleCardClick}
          className="inline-flex items-center gap-1 text-xs font-semibold text-neutral-600 dark:text-neutral-300 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors cursor-pointer py-1 whitespace-nowrap"
        >
          <span>Preview</span>
          <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 transition-transform" />
        </a>

        <button
          type="button"
          onClick={handleDownloadClick}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-lg sm:rounded-xl text-xs font-semibold transition-all duration-200 shadow-2xs cursor-pointer whitespace-nowrap shrink-0 ${
            downloaded
              ? 'bg-emerald-600 text-white'
              : 'bg-neutral-900 hover:bg-indigo-600 text-white dark:bg-indigo-600 dark:hover:bg-indigo-500 dark:text-white'
          }`}
        >
          {downloaded ? (
            <>
              <Check className="w-3.5 h-3.5" />
              <span>Downloaded</span>
            </>
          ) : (
            <>
              <Download className="w-3.5 h-3.5" />
              <span>Download</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
