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
      className="group fontora-card fontora-card-hover flex flex-col overflow-hidden cursor-pointer text-left"
    >
      {/* Card Header */}
      <div className="px-5 py-4 flex items-start justify-between gap-3 border-b border-slate-100 dark:border-[#1B3552]">
        <div className="min-w-0 space-y-1">
          <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs font-medium leading-tight">
            <span className="text-[#0070F3] dark:text-[#60A5FA] font-semibold">
              {font.language}
            </span>
            <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">·</span>
            <span className="text-slate-500 dark:text-slate-400 truncate max-w-[130px] sm:max-w-none">
              {font.category}
            </span>
            <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">·</span>
            <span className="text-slate-500 dark:text-slate-400 font-mono text-[11px]">
              {font.fontFormat}
            </span>
          </div>
          <h3 className="font-bold text-[#0A2540] dark:text-slate-50 group-hover:text-[#0070F3] dark:group-hover:text-[#60A5FA] transition-colors text-base truncate">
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
          className={`p-2 rounded-lg transition-colors duration-150 cursor-pointer shrink-0 border ${
            isFavorite
              ? 'bg-rose-50 text-rose-600 border-rose-200 dark:bg-rose-950/70 dark:text-rose-400 dark:border-rose-800/70'
              : 'bg-[#F7F9FC] text-slate-400 hover:text-rose-500 hover:bg-rose-50 border-slate-200/80 dark:bg-[#102A45] dark:border-[#1B3552] dark:text-slate-400 dark:hover:text-rose-400'
          }`}
          title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          aria-label={isFavorite ? `Remove ${font.name} from favorites` : `Save ${font.name} to favorites`}
        >
          <Heart className={`w-4 h-4 ${isFavorite ? 'fill-rose-500 text-rose-500' : ''}`} />
        </button>
      </div>

      {/* Font Live Preview Box */}
      <div className="px-5 py-5 bg-white dark:bg-[#0B1E33] flex-1 flex flex-col justify-between gap-3 min-h-[126px] border-b border-slate-100 dark:border-[#1B3552]">
        <div
          className={`w-full my-auto py-1 text-[18px] sm:text-xl text-[#0A2540] dark:text-slate-100 transition-colors break-words ${
            isRTL ? 'text-right leading-[2.3]' : 'text-left leading-[2.1]'
          }`}
          dir={isRTL ? 'rtl' : 'ltr'}
          style={{ fontFamily: font.cssFontFamily }}
        >
          {font.previewText}
        </div>

        <div className="flex items-center justify-between gap-2 pt-1 text-[11px] text-slate-500 dark:text-slate-400 font-mono tabular-nums">
          <span className="truncate">{font.designer}</span>
          <span className="shrink-0">
            {font.fileSize} · {font.weights.length} {font.weights.length === 1 ? 'style' : 'styles'}
          </span>
        </div>
      </div>

      {/* Card Footer */}
      <div
        className="px-5 py-3.5 bg-[#F7F9FC]/60 dark:bg-[#08192B] flex items-center justify-between gap-2"
        onClick={(e) => e.stopPropagation()}
      >
        <a
          href={detailUrl}
          onClick={handleCardClick}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A2540] dark:text-slate-300 group-hover:text-[#0070F3] dark:group-hover:text-[#60A5FA] transition-colors cursor-pointer py-1 whitespace-nowrap"
        >
          <span>Preview</span>
          <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 transition-transform" />
        </a>

        <button
          type="button"
          onClick={handleDownloadClick}
          className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
            downloaded
              ? 'bg-emerald-600 text-white'
              : 'bg-[#0070F3] hover:bg-[#005CC8] text-white shadow-2xs'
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
