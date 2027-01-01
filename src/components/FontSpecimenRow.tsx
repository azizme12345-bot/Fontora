import { useState, useEffect, useRef } from 'react';
import { Font } from '../data/fonts';
import { ensureGoogleFontLoaded } from '../utils/loadGoogleFont';
import { getActualFontFamily, isVerifiedExactFontMatch } from '../utils/downloadFont';
import { Heart, Download, Check, Share2, Copy, Code2 } from 'lucide-react';

interface FontSpecimenRowProps {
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
  if (lower.includes('crulp')) return 'CRULP Open';
  if (lower.includes('community')) return 'Community License';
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

export function FontSpecimenRow({
  font,
  isFavorite,
  onToggleFavorite,
  onSelectFont,
  onDownload,
  customPreviewText,
  previewSize,
}: FontSpecimenRowProps) {
  const [downloaded, setDownloaded] = useState(false);
  const [shared, setShared] = useState(false);
  const [copiedText, setCopiedText] = useState(false);
  const [copiedCss, setCopiedCss] = useState(false);
  const rowRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (typeof IntersectionObserver === 'undefined') {
      ensureGoogleFontLoaded(font.cssFontFamily);
      return;
    }
    const el = rowRef.current;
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
  const isUrduDefault = !trimmedCustom && font.language === 'Urdu';
  const isNastaleeq = font.language === 'Urdu' && font.category === 'Nastaleeq';
  const isHindi = !trimmedCustom && font.language === 'Hindi';
  const detailUrl = `/fonts/${font.slug}`;
  const shortLicense = getShortLicense(font.license);
  const actualFamily = getActualFontFamily(font);
  const isExactMatch = isVerifiedExactFontMatch(font);

  const handleRowClick = (e: React.MouseEvent) => {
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
      isRTL ? ` direction: rtl; text-align: center; line-height: ${isNastaleeq ? '2.3' : '1.9'};` : ''
    }`;
    if (await copyTextSafely(cssRule)) {
      setCopiedCss(true);
      setTimeout(() => setCopiedCss(false), 1800);
    }
  };

  const specimenFontSizeStyle = previewSize
    ? `clamp(28px, 6.2vw, ${previewSize}px)`
    : undefined;

  const lineHeightClass = isNastaleeq
    ? 'leading-[2.35] py-3 sm:py-4'
    : isRTL
    ? 'leading-[1.9] py-2 sm:py-3'
    : isHindi
    ? 'leading-[1.7] py-2'
    : 'leading-[1.35] py-2';

  return (
    <article
      ref={rowRef}
      onClick={handleRowClick}
      className="group border-b border-zinc-200 dark:border-zinc-800/85 py-10 sm:py-12 md:py-14 cursor-pointer text-center"
    >
      {/* Specimen Preview — rendered directly on the page background */}
      <div className="w-full max-w-5xl mx-auto overflow-visible px-1">
        <div
          className={`w-full text-center text-zinc-900 dark:text-zinc-50 transition-colors text-balance ${
            previewSize ? '' : 'text-[clamp(1.75rem,4.5vw,2.75rem)]'
          } ${lineHeightClass} ${
            isUrduDefault
              ? 'sm:whitespace-nowrap break-words'
              : !trimmedCustom &&
                font.language !== 'Arabic' &&
                font.category !== 'Monospace' &&
                displayText.length <= 28
              ? 'md:whitespace-nowrap break-words'
              : 'break-words'
          }`}
          dir={isRTL ? 'rtl' : 'ltr'}
          lang={
            !trimmedCustom
              ? font.language === 'Urdu'
                ? 'ur'
                : font.language === 'Arabic'
                ? 'ar'
                : font.language === 'Hindi'
                ? 'hi'
                : undefined
              : undefined
          }
          style={{
            fontFamily: font.cssFontFamily,
            fontFeatureSettings: '"kern" 1, "liga" 1, "calt" 1',
            ...(specimenFontSizeStyle ? { fontSize: specimenFontSizeStyle } : {}),
          }}
        >
          {displayText}
        </div>
      </div>

      {/* Font Name */}
      <h3 className="mt-4 sm:mt-5 text-base sm:text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
        <a
          href={detailUrl}
          onClick={handleRowClick}
          className="hover:underline underline-offset-4 focus-visible:outline-hidden"
        >
          {font.name}
        </a>
      </h3>

      {/* Clean Unboxed Metadata */}
      <p className="mt-1.5 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs sm:text-[13px] text-zinc-500 dark:text-zinc-400">
        <span>{font.language}</span>
        <span className="text-zinc-300 dark:text-zinc-700" aria-hidden="true">
          ·
        </span>
        <span>{font.category}</span>
        <span className="text-zinc-300 dark:text-zinc-700" aria-hidden="true">
          ·
        </span>
        <span>{font.designer}</span>
        <span className="text-zinc-300 dark:text-zinc-700" aria-hidden="true">
          ·
        </span>
        <span title={font.license}>{shortLicense}</span>
        <span className="text-zinc-300 dark:text-zinc-700" aria-hidden="true">
          ·
        </span>
        <span className="tabular-nums">
          {font.fontFormat} · {font.fileSize}
        </span>
        <span className="text-zinc-300 dark:text-zinc-700" aria-hidden="true">
          ·
        </span>
        <span className="tabular-nums">
          {font.weights.length} {font.weights.length === 1 ? 'style' : 'styles'}
        </span>
        {!isExactMatch && (
          <>
            <span className="text-zinc-300 dark:text-zinc-700" aria-hidden="true">
              ·
            </span>
            <span title={`Served using open-source ${actualFamily} file`}>
              File: {actualFamily}
            </span>
          </>
        )}
      </p>

      {/* Subtle Unboxed Inline Actions */}
      <div
        className="mt-4 flex flex-wrap items-center justify-center gap-x-5 sm:gap-x-6 gap-y-2 text-xs font-medium"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleCopySampleClick}
          className="inline-flex items-center gap-1.5 py-2 sm:py-1.5 text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors cursor-pointer whitespace-nowrap"
          title="Copy sample text"
          aria-label={`Copy sample text for ${font.name}`}
        >
          {copiedText ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span className="text-emerald-600 dark:text-emerald-400">Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copy text</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={handleCopyCssClick}
          className="inline-flex items-center gap-1.5 py-2 sm:py-1.5 text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors cursor-pointer whitespace-nowrap"
          title="Copy CSS font-family rule"
          aria-label={`Copy CSS rule for ${font.name}`}
        >
          {copiedCss ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span className="text-emerald-600 dark:text-emerald-400">CSS copied</span>
            </>
          ) : (
            <>
              <Code2 className="w-3.5 h-3.5" />
              <span>Copy CSS</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={handleShareClick}
          className="inline-flex items-center gap-1.5 py-2 sm:py-1.5 text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors cursor-pointer whitespace-nowrap"
          title={shared ? 'Link copied!' : `Share ${font.name}`}
          aria-label={shared ? `${font.name} link copied` : `Share ${font.name}`}
        >
          {shared ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span className="text-emerald-600 dark:text-emerald-400">Link copied</span>
            </>
          ) : (
            <>
              <Share2 className="w-3.5 h-3.5" />
              <span>Share</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={handleFavoriteClick}
          aria-pressed={isFavorite}
          className={`inline-flex items-center gap-1.5 py-2 sm:py-1.5 transition-colors cursor-pointer whitespace-nowrap ${
            isFavorite
              ? 'text-rose-600 dark:text-rose-400'
              : 'text-zinc-500 dark:text-zinc-400 hover:text-rose-500 dark:hover:text-rose-400'
          }`}
          title={isFavorite ? 'Remove from favorites' : 'Save to favorites'}
          aria-label={
            isFavorite ? `Remove ${font.name} from favorites` : `Save ${font.name} to favorites`
          }
        >
          <Heart className={`w-3.5 h-3.5 ${isFavorite ? 'fill-rose-500 text-rose-500' : ''}`} />
          <span>{isFavorite ? 'Saved' : 'Save'}</span>
        </button>

        <button
          type="button"
          onClick={handleDownloadClick}
          className={`inline-flex items-center gap-1.5 py-2 sm:py-1.5 font-semibold transition-colors cursor-pointer whitespace-nowrap ${
            downloaded
              ? 'text-emerald-600 dark:text-emerald-400'
              : 'text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300 underline underline-offset-4 decoration-indigo-500/40 hover:decoration-indigo-500'
          }`}
          aria-label={`Download ${font.name}`}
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
    </article>
  );
}
