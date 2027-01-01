import { useState, useEffect, useRef } from 'react';
import { Font } from '../data/fonts';
import { ensureGoogleFontLoaded } from '../utils/loadGoogleFont';
import {
  Heart,
  Download,
  ArrowRight,
  Check,
  Share2,
  Copy,
  Code2,
  ShieldCheck,
} from 'lucide-react';

interface FontCardProps {
  font: Font;
  isFavorite: boolean;
  onToggleFavorite: (fontId: string, e: React.MouseEvent) => void;
  onSelectFont: (font: Font) => void;
  onDownload: (font: Font, e: React.MouseEvent) => Promise<boolean> | void;
  customPreviewText?: string;
  previewSize?: number;
}

const RTL_REGEX = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;

function getShortLicense(license: string): string {
  const lower = license.toLowerCase();
  if (lower.includes('sil open font license') || lower.includes('ofl')) return 'SIL OFL';
  if (lower.includes('apache')) return 'Apache 2.0';
  if (lower.includes('ubuntu')) return 'Ubuntu License';
  if (lower.includes('freeware')) return 'Freeware';
  return license.split('(')[0].trim().slice(0, 18);
}

async function copyTextSafely(text: string): Promise<boolean> {
  try {
    if (
      typeof navigator !== 'undefined' &&
      navigator.clipboard &&
      typeof navigator.clipboard.writeText === 'function'
    ) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    if (typeof document !== 'undefined') {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(textarea);
      return ok;
    }
  } catch {
    return false;
  }
  return false;
}

export function FontCard({
  font,
  isFavorite,
  onToggleFavorite,
  onSelectFont,
  onDownload,
  customPreviewText,
  previewSize,
}: FontCardProps) {
  const [downloaded, setDownloaded] = useState(false);
  const [shared, setShared] = useState(false);
  const [copiedText, setCopiedText] = useState(false);
  const [copiedCss, setCopiedCss] = useState(false);
  const cardRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (typeof IntersectionObserver === 'undefined') {
      ensureGoogleFontLoaded(font.cssFontFamily);
      return;
    }
    const el = cardRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          ensureGoogleFontLoaded(font.cssFontFamily);
          observer.disconnect();
        }
      },
      { rootMargin: '250px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [font.cssFontFamily]);

  const trimmedCustom = customPreviewText?.trim() || '';
  const displayText = trimmedCustom || font.previewText;
  const isRTL = trimmedCustom
    ? RTL_REGEX.test(trimmedCustom)
    : font.language === 'Urdu' || font.language === 'Arabic';
  const isNastaleeq = font.language === 'Urdu' && font.category === 'Nastaleeq';
  const detailUrl = `/fonts/${font.slug}`;
  const shortLicense = getShortLicense(font.license);

  const handleCardClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onSelectFont(font);
  };

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleFavorite(font.id, e);
  };

  const handleDownloadClick = async (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    const result = await onDownload(font, e);
    if (result !== false) {
      setDownloaded(true);
      setTimeout(() => setDownloaded(false), 2500);
    }
  };

  const handleShareClick = async (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    const origin =
      typeof window !== 'undefined' && window.location?.origin
        ? window.location.origin
        : 'https://fontora-ten.vercel.app';
    const fullUrl = `${origin}${detailUrl}`;

    try {
      if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
        await navigator.share({
          title: `${font.name} — Fontora`,
          text: `Preview and download ${font.name} (${font.language} ${font.category}) on Fontora.`,
          url: fullUrl,
        });
        setShared(true);
        setTimeout(() => setShared(false), 2000);
        return;
      }
    } catch {
      // User dismissed share sheet or share API failed; fall through to clipboard
    }

    if (await copyTextSafely(fullUrl)) {
      setShared(true);
      setTimeout(() => setShared(false), 2000);
    }
  };

  const handleCopySampleClick = async (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    if (await copyTextSafely(displayText)) {
      setCopiedText(true);
      setTimeout(() => setCopiedText(false), 1800);
    }
  };

  const handleCopyCssClick = async (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    const cssRule = `font-family: ${font.cssFontFamily};${
      isRTL ? ` direction: rtl; text-align: right; line-height: ${isNastaleeq ? '2.2' : '1.9'};` : ''
    }`;
    if (await copyTextSafely(cssRule)) {
      setCopiedCss(true);
      setTimeout(() => setCopiedCss(false), 1800);
    }
  };

  return (
    <article
      ref={cardRef}
      onClick={handleCardClick}
      className="group fontora-card fontora-card-hover flex flex-col overflow-hidden cursor-pointer text-left h-full"
    >
      {/* Card Header */}
      <header className="px-5 pt-4 pb-3.5 flex items-start justify-between gap-3 border-b border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-[#121215]">
        <div className="min-w-0 space-y-1">
          <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11px] font-medium leading-tight">
            <span className="text-indigo-600 dark:text-indigo-400 font-semibold">
              {font.language}
            </span>
            <span className="text-zinc-300 dark:text-zinc-700" aria-hidden="true">
              ·
            </span>
            <span className="text-zinc-500 dark:text-zinc-400 truncate max-w-[120px] sm:max-w-none">
              {font.category}
            </span>
            <span className="text-zinc-300 dark:text-zinc-700" aria-hidden="true">
              ·
            </span>
            <span className="text-zinc-500 dark:text-zinc-400 font-mono">
              {font.fontFormat}
            </span>
          </div>

          <h3 className="font-bold text-zinc-900 dark:text-zinc-50 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors text-base leading-snug truncate">
            <a
              href={detailUrl}
              onClick={handleCardClick}
              className="hover:underline focus-visible:outline-hidden"
            >
              {font.name}
            </a>
          </h3>
        </div>

        {/* Share & Favorite Actions */}
        <div className="flex items-center gap-1.5 shrink-0" onClick={(e) => e.stopPropagation()}>
          <button
            type="button"
            onClick={handleShareClick}
            className={`p-2 rounded-lg transition-colors duration-150 cursor-pointer border ${
              shared
                ? 'bg-emerald-50 text-emerald-600 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-400 dark:border-emerald-800/70'
                : 'bg-zinc-100 text-zinc-500 hover:text-indigo-600 hover:bg-indigo-50/70 border-zinc-200 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-400 dark:hover:text-indigo-400 dark:hover:border-indigo-500/40'
            }`}
            title={shared ? 'Link copied!' : `Share ${font.name}`}
            aria-label={shared ? `${font.name} link copied` : `Share ${font.name}`}
          >
            {shared ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={handleFavoriteClick}
            aria-pressed={isFavorite}
            className={`p-2 rounded-lg transition-colors duration-150 cursor-pointer border ${
              isFavorite
                ? 'bg-rose-50 text-rose-600 border-rose-200 dark:bg-rose-950/60 dark:text-rose-400 dark:border-rose-800/70'
                : 'bg-zinc-100 text-zinc-400 hover:text-rose-500 hover:bg-rose-50 border-zinc-200 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-400 dark:hover:text-rose-400 dark:hover:border-rose-500/40'
            }`}
            title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
            aria-label={isFavorite ? `Remove ${font.name} from favorites` : `Save ${font.name} to favorites`}
          >
            <Heart className={`w-4 h-4 ${isFavorite ? 'fill-rose-500 text-rose-500' : ''}`} />
          </button>
        </div>
      </header>

      {/* Live Specimen Preview Stage */}
      <div className="relative px-5 py-5 bg-white dark:bg-[#121215] flex-1 flex flex-col justify-between gap-3 min-h-[184px] border-b border-zinc-200/80 dark:border-zinc-800">
        {/* Top Specimen Toolbar */}
        <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">
          <span>{isRTL ? 'RTL Specimen' : 'LTR Specimen'}</span>
          <button
            type="button"
            onClick={handleCopySampleClick}
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 border border-zinc-200/80 dark:border-zinc-800 transition-colors cursor-pointer normal-case tracking-normal font-sans text-[11px] font-medium"
            title="Copy sample text"
            aria-label={`Copy sample text for ${font.name}`}
          >
            {copiedText ? (
              <>
                <Check className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                <span className="text-emerald-600 dark:text-emerald-400">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        {/* Rendered Typeface Sample */}
        <div
          className={`w-full my-auto text-zinc-900 dark:text-zinc-100 transition-colors break-words ${
            previewSize ? '' : 'text-[22px] sm:text-[24px]'
          } ${
            isNastaleeq
              ? 'text-right leading-[2.5] py-3'
              : isRTL
              ? 'text-right leading-[2.15] py-2'
              : 'text-left leading-[1.65] py-1'
          }`}
          dir={isRTL ? 'rtl' : 'ltr'}
          lang={!trimmedCustom ? (font.language === 'Urdu' ? 'ur' : font.language === 'Arabic' ? 'ar' : undefined) : undefined}
          style={{
            fontFamily: font.cssFontFamily,
            ...(previewSize ? { fontSize: `${previewSize}px` } : {}),
          }}
        >
          {displayText}
        </div>

        {/* Compact Technical Metadata Row */}
        <div className="flex items-center justify-between gap-2 pt-2 border-t border-dashed border-zinc-200 dark:border-zinc-800 text-[11px] text-zinc-500 dark:text-zinc-400">
          <span className="truncate font-medium" title={font.designer}>
            {font.designer}
          </span>
          <span className="shrink-0 font-mono tabular-nums inline-flex items-center gap-1.5">
            <span className="inline-flex items-center gap-0.5 text-zinc-700 dark:text-zinc-300" title={font.license}>
              <ShieldCheck className="w-3 h-3 text-indigo-500 dark:text-indigo-400" />
              <span>{shortLicense}</span>
            </span>
            <span className="text-zinc-300 dark:text-zinc-700" aria-hidden="true">
              ·
            </span>
            <span>
              {font.fileSize} · {font.weights.length}{' '}
              {font.weights.length === 1 ? 'style' : 'styles'}
            </span>
          </span>
        </div>
      </div>

      {/* Card Footer Actions */}
      <footer
        className="px-5 py-3 bg-zinc-50 dark:bg-[#18181B] flex items-center justify-between gap-2"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 min-w-0">
          <a
            href={detailUrl}
            onClick={handleCardClick}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-800 dark:text-zinc-200 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors cursor-pointer py-1 whitespace-nowrap"
          >
            <span>Preview</span>
            <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 transition-transform" />
          </a>

          <button
            type="button"
            onClick={handleCopyCssClick}
            className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap border ${
              copiedCss
                ? 'bg-emerald-50 text-emerald-600 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-400 dark:border-emerald-800/70'
                : 'bg-white text-zinc-600 hover:text-indigo-600 border-zinc-200 dark:bg-[#121215] dark:border-zinc-700/80 dark:text-zinc-300 dark:hover:text-indigo-400'
            }`}
            title="Copy CSS font-family rule"
            aria-label={`Copy CSS rule for ${font.name}`}
          >
            {copiedCss ? <Check className="w-3 h-3" /> : <Code2 className="w-3 h-3" />}
            <span>{copiedCss ? 'CSS Copied' : 'CSS'}</span>
          </button>
        </div>

        <button
          type="button"
          onClick={handleDownloadClick}
          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
            downloaded
              ? 'bg-emerald-600 text-white'
              : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-xs'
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
      </footer>
    </article>
  );
}
