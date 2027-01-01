import { useState, useEffect } from 'react';
import { Font } from '../data/fonts';
import { FontCard } from '../components/FontCard';
import { GlyphInspector } from '../components/GlyphInspector';
import { getRichFontDetailContent } from '../utils/fontDetailsContent';
import { ensureGoogleFontLoaded } from '../utils/loadGoogleFont';
import { getActualFontFilename, getActualFontFamily, isVerifiedExactFontMatch } from '../utils/downloadFont';
import {
  Heart,
  Download,
  Copy,
  Check,
  ArrowLeft,
  ShieldCheck,
  User,
  FileText,
  HardDrive,
  BookOpen,
  Cpu,
  Monitor,
  Smartphone,
  Layers,
  Code2,
  CheckCircle2,
  Briefcase,
  AlertCircle,
  ExternalLink,
} from 'lucide-react';

interface FontDetailViewProps {
  font: Font;
  allFonts: Font[];
  isFavorite: boolean;
  onToggleFavorite: (fontId: string, e: React.MouseEvent) => void;
  onSelectFont: (font: Font) => void;
  onDownload: (font: Font, e: React.MouseEvent) => Promise<boolean> | void;
  navigate: (route: string) => void;
}

export function FontDetailView({
  font,
  allFonts,
  isFavorite,
  onToggleFavorite,
  onSelectFont,
  onDownload,
  navigate,
}: FontDetailViewProps) {
  const [customText, setCustomText] = useState(font.previewText);
  const [fontSize, setFontSize] = useState(20);
  const [copied, setCopied] = useState(false);
  const [cssCopied, setCssCopied] = useState(false);
  const [embedCopied, setEmbedCopied] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  useEffect(() => {
    setCustomText(font.previewText);
    setFontSize(20);
    ensureGoogleFontLoaded(font.cssFontFamily);
  }, [font.id, font.previewText, font.cssFontFamily]);

  const relatedFonts = allFonts
    .filter((f) => f.language === font.language && f.id !== font.id)
    .slice(0, 2);

  const content = getRichFontDetailContent(font, allFonts);
  const {
    overviewHistory,
    typographyStyle,
    idealUseCases,
    pairingsStyling,
    installationGuide,
  } = content;

  const copySafely = async (text: string): Promise<boolean> => {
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
  };

  const familyMatch = font.cssFontFamily.match(/["']([^"']+)["']/);
  const rawFamily = (familyMatch ? familyMatch[1] : font.name).trim();
  const googleEmbedHref = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(rawFamily).replace(/%20/g, '+')}&display=swap`;
  const htmlEmbedSnippet = `<link rel="preconnect" href="https://fonts.googleapis.com">\n<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n<link href="${googleEmbedHref}" rel="stylesheet">`;

  const handleCopyEmbed = async () => {
    if (await copySafely(htmlEmbedSnippet)) {
      setEmbedCopied(true);
      setTimeout(() => setEmbedCopied(false), 2000);
    }
  };

  const handleCopy = async () => {
    if (await copySafely(customText)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleCopyCss = async () => {
    if (await copySafely(pairingsStyling.cssSnippet)) {
      setCssCopied(true);
      setTimeout(() => setCssCopied(false), 2000);
    }
  };

  const handleDownload = async (e: React.MouseEvent) => {
    const result = await onDownload(font, e);
    if (result !== false) {
      setDownloaded(true);
      setTimeout(() => setDownloaded(false), 2500);
    }
  };

  const isRTL = font.language === 'Urdu' || font.language === 'Arabic';
  const actualFilename = getActualFontFilename(font);
  const actualFamily = getActualFontFamily(font);
  const isExactMatch = isVerifiedExactFontMatch(font);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Back Button */}
      <button
        onClick={() => navigate('fonts')}
        className="flex items-center gap-2 text-sm font-semibold text-slate-600 dark:text-zinc-300 hover:text-[#4F46E5] dark:hover:text-[#818CF8] transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>All Fonts</span>
      </button>

      {/* Main Header Card & Interactive Tester */}
      <div className="fontora-card overflow-hidden">
        <div className="p-8 sm:p-10 bg-white dark:bg-[#121215] border-b border-slate-200 dark:border-[#27272A] flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-zinc-400">
              <span className="text-[#4F46E5] dark:text-[#818CF8] font-semibold">
                {font.language}
              </span>
              <span aria-hidden="true">·</span>
              <span>{font.category}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 text-[#18181B] dark:text-zinc-200">
                <ShieldCheck className="w-3.5 h-3.5 text-[#4F46E5] dark:text-[#818CF8]" /> {font.license}
              </span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#18181B] dark:text-white tracking-tight">
              {font.name}
            </h1>
            <p className="text-slate-600 dark:text-zinc-300 text-base max-w-2xl leading-relaxed">
              {font.description}
            </p>
            {!isExactMatch && (
              <div className="flex items-start gap-2.5 p-3.5 rounded-lg bg-amber-50 dark:bg-amber-950/35 border border-amber-200 dark:border-amber-800/70 text-xs text-amber-900 dark:text-amber-200 max-w-2xl leading-relaxed">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
                <span>
                  <strong>Manual review / substitute file notice:</strong> The original font binary for <em>{font.name}</em> is not hosted here. This page previews and downloads the open-source <strong>{actualFamily}</strong> file (<code className="font-mono">{actualFilename}</code>, {font.fileSize}
                  {font.actualFileDesigner ? `, upstream designer: ${font.actualFileDesigner}` : ''}
                  {font.actualFileLicense ? `, license: ${font.actualFileLicense}` : ''}) as a substitute. Confirm the license inside the downloaded file before commercial use.
                </span>
              </div>
            )}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 dark:text-zinc-400 pt-1">
              <span>
                Served file: <code className="font-mono text-zinc-700 dark:text-zinc-200">{actualFilename}</code>
              </span>
              <a
                href={font.fontFileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#4F46E5] dark:text-[#818CF8] hover:underline font-medium"
              >
                <span>Source file URL</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={(e) => onToggleFavorite(font.id, e)}
              className={`px-4 py-3 rounded-lg border transition-colors flex items-center gap-2 text-sm font-semibold cursor-pointer ${
                isFavorite
                  ? 'bg-rose-50 text-rose-600 border-rose-200 dark:bg-rose-950/60 dark:border-rose-800'
                  : 'bg-[#FAFAFA] text-[#18181B] border-slate-200 hover:bg-slate-100 dark:bg-[#18181B] dark:text-zinc-200 dark:border-[#27272A] dark:hover:bg-[#18181B]'
              }`}
            >
              <Heart className={`w-4 h-4 ${isFavorite ? 'fill-rose-500 text-rose-500' : ''}`} />
              <span>{isFavorite ? 'Saved' : 'Favorite'}</span>
            </button>

            <button
              onClick={handleDownload}
              className={`px-6 py-3 rounded-lg text-sm font-semibold transition-colors shadow-xs flex items-center gap-2 cursor-pointer ${
                downloaded
                  ? 'bg-emerald-600 text-white'
                  : 'bg-[#4F46E5] hover:bg-[#4338CA] text-white'
              }`}
            >
              {downloaded ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Downloading...</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  <span>Download ({font.fontFormat})</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Font Metadata Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 p-6 sm:px-10 bg-[#FAFAFA] dark:bg-[#18181B] border-b border-slate-200 dark:border-[#27272A]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-white dark:bg-[#121215] border border-slate-200 dark:border-[#27272A] flex items-center justify-center text-[#4F46E5] dark:text-[#818CF8]">
              <User className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs text-slate-500 dark:text-zinc-400 font-medium">Designer</div>
              <div className="text-sm font-bold text-[#18181B] dark:text-zinc-100">{font.designer}</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-white dark:bg-[#121215] border border-slate-200 dark:border-[#27272A] flex items-center justify-center text-[#4F46E5] dark:text-[#818CF8]">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs text-slate-500 dark:text-zinc-400 font-medium">Format</div>
              <div className="text-sm font-bold text-[#18181B] dark:text-zinc-100">{font.fontFormat}</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-white dark:bg-[#121215] border border-slate-200 dark:border-[#27272A] flex items-center justify-center text-[#4F46E5] dark:text-[#818CF8]">
              <HardDrive className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs text-slate-500 dark:text-zinc-400 font-medium">File Size</div>
              <div className="text-sm font-bold text-[#18181B] dark:text-zinc-100">{font.fileSize}</div>
            </div>
          </div>
        </div>

        {/* Live Preview Testing Box */}
        <div className="p-8 sm:p-10 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h2 className="font-bold text-[#18181B] dark:text-zinc-100 text-lg">Type Tester</h2>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-500 dark:text-zinc-400 font-semibold">Size: {fontSize}px</span>
                <input
                  type="range"
                  min="14"
                  max="72"
                  value={fontSize}
                  onChange={(e) => setFontSize(Number(e.target.value))}
                  aria-label="Preview font size"
                  className="w-32 accent-[#4F46E5] cursor-pointer"
                />
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="px-3.5 py-2 bg-[#FAFAFA] hover:bg-slate-100 dark:bg-[#18181B] dark:hover:bg-[#18181B] text-[#18181B] dark:text-zinc-200 border border-slate-200 dark:border-[#27272A] rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          </div>

          <textarea
            rows={2}
            value={customText}
            onChange={(e) => setCustomText(e.target.value)}
            aria-label={`Test text for ${font.name}`}
            className={`w-full bg-[#FAFAFA] dark:bg-[#09090B] border border-slate-200 dark:border-[#27272A] rounded-lg p-4 text-[#18181B] dark:text-zinc-100 text-sm focus:outline-hidden focus:ring-2 focus:ring-[#4F46E5] resize-none ${
              isRTL ? 'text-right leading-[2.0]' : 'text-left leading-relaxed'
            }`}
            dir={isRTL ? 'rtl' : 'ltr'}
          />

          <div className="bg-[#FAFAFA] dark:bg-[#09090B] border border-slate-200 dark:border-[#27272A] rounded-lg p-8 sm:p-10 min-h-[200px] flex items-center justify-center overflow-x-auto">
            <div
              className="w-full text-[#18181B] dark:text-zinc-100 text-center transition-all"
              style={{
                fontFamily: font.cssFontFamily,
                fontSize: `${fontSize}px`,
                lineHeight: 2.2,
              }}
              dir={isRTL ? 'rtl' : 'ltr'}
            >
              {customText || font.previewText}
            </div>
          </div>
        </div>
      </div>

      {/* Glyph & Character Inspector */}
      <GlyphInspector font={font} />

      {/* Rich Structured Article Sections */}
      <article className="space-y-8">
        {/* Section 1: Font Overview & History */}
        <section className="fontora-card p-8 sm:p-10 space-y-6">
          <div className="flex items-center gap-3 border-b border-slate-100 dark:border-[#27272A] pb-4">
            <div className="w-9 h-9 rounded-lg bg-[#FAFAFA] dark:bg-[#18181B] text-[#4F46E5] dark:text-[#818CF8] border border-slate-200 dark:border-[#27272A] flex items-center justify-center">
              <BookOpen className="w-4 h-4" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#18181B] dark:text-zinc-100">
              Font Overview &amp; History
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm sm:text-base text-slate-600 dark:text-zinc-300 leading-relaxed">
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-[#18181B] dark:text-zinc-100">
                Script Heritage &amp; Origin
              </h3>
              <p>{overviewHistory.heritageParagraph}</p>
            </div>
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-[#18181B] dark:text-zinc-100">
                Release Profile &amp; Licensing
              </h3>
              <p>{overviewHistory.releaseProfileParagraph}</p>
            </div>
          </div>
        </section>

        {/* Section 2: Typography Features & Design Style */}
        <section className="fontora-card p-8 sm:p-10 space-y-6">
          <div className="flex items-center gap-3 border-b border-slate-100 dark:border-[#27272A] pb-4">
            <div className="w-9 h-9 rounded-lg bg-[#FAFAFA] dark:bg-[#18181B] text-[#4F46E5] dark:text-[#818CF8] border border-slate-200 dark:border-[#27272A] flex items-center justify-center">
              <Cpu className="w-4 h-4" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#18181B] dark:text-zinc-100">
              Typography Features &amp; Design Style
            </h2>
          </div>

          <div className="space-y-2 text-sm sm:text-base text-slate-600 dark:text-zinc-300 leading-relaxed">
            <h3 className="text-sm font-bold text-[#18181B] dark:text-zinc-100">
              Visual Anatomy &amp; Weight Architecture
            </h3>
            <p>{typographyStyle.anatomyParagraph}</p>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-bold text-[#18181B] dark:text-zinc-100">
              Technical Encoding &amp; Script Support
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="bg-[#FAFAFA] dark:bg-[#18181B] p-4 rounded-lg border border-slate-200/80 dark:border-[#27272A]">
                <div className="text-xs text-slate-500 dark:text-zinc-400 font-medium">Script &amp; Direction</div>
                <div className="font-semibold text-[#18181B] dark:text-zinc-100 mt-1">
                  {typographyStyle.specs.scriptSystem} • {typographyStyle.specs.direction}
                </div>
              </div>
              <div className="bg-[#FAFAFA] dark:bg-[#18181B] p-4 rounded-lg border border-slate-200/80 dark:border-[#27272A]">
                <div className="text-xs text-slate-500 dark:text-zinc-400 font-medium">Weights &amp; Format</div>
                <div className="font-semibold text-[#18181B] dark:text-zinc-100 mt-1">
                  {typographyStyle.specs.weightSummary} • {font.fontFormat}
                </div>
              </div>
              <div className="bg-[#FAFAFA] dark:bg-[#18181B] p-4 rounded-lg border border-slate-200/80 dark:border-[#27272A]">
                <div className="text-xs text-slate-500 dark:text-zinc-400 font-medium">Unicode Ranges</div>
                <div className="font-semibold text-[#18181B] dark:text-zinc-100 mt-1">
                  {typographyStyle.specs.encoding}: {typographyStyle.specs.unicodeRanges}
                </div>
              </div>
              <div className="bg-[#FAFAFA] dark:bg-[#18181B] p-4 rounded-lg border border-slate-200/80 dark:border-[#27272A]">
                <div className="text-xs text-slate-500 dark:text-zinc-400 font-medium">OpenType Shaping</div>
                <div className="font-semibold text-[#18181B] dark:text-zinc-100 mt-1">
                  {typographyStyle.specs.shapingFeatures}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Ideal Use Cases */}
        <section className="fontora-card p-8 sm:p-10 space-y-6">
          <div className="flex items-center gap-3 border-b border-slate-100 dark:border-[#27272A] pb-4">
            <div className="w-9 h-9 rounded-lg bg-[#FAFAFA] dark:bg-[#18181B] text-[#4F46E5] dark:text-[#818CF8] border border-slate-200 dark:border-[#27272A] flex items-center justify-center">
              <Briefcase className="w-4 h-4" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#18181B] dark:text-zinc-100">
              Ideal Use Cases
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm sm:text-base text-slate-600 dark:text-zinc-300 leading-relaxed">
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-[#18181B] dark:text-zinc-100">
                Web Design &amp; Branding
              </h3>
              <p>{idealUseCases.digitalBrandingParagraph}</p>
            </div>
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-[#18181B] dark:text-zinc-100">
                Print &amp; Creative Media
              </h3>
              <p>{idealUseCases.printCreativeParagraph}</p>
            </div>
          </div>

          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-slate-600 dark:text-zinc-300 bg-[#FAFAFA] dark:bg-[#18181B] rounded-lg p-5 border border-slate-200/80 dark:border-[#27272A]">
            {idealUseCases.useCaseBullets.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#4F46E5] dark:text-[#818CF8] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Section 4: Pairings & Styling Recommendations */}
        <section className="fontora-card p-8 sm:p-10 space-y-6">
          <div className="flex items-center gap-3 border-b border-slate-100 dark:border-[#27272A] pb-4">
            <div className="w-9 h-9 rounded-lg bg-[#FAFAFA] dark:bg-[#18181B] text-[#4F46E5] dark:text-[#818CF8] border border-slate-200 dark:border-[#27272A] flex items-center justify-center">
              <Layers className="w-4 h-4" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#18181B] dark:text-zinc-100">
              Pairings &amp; Styling Recommendations
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm sm:text-base text-slate-600 dark:text-zinc-300 leading-relaxed">
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-[#18181B] dark:text-zinc-100">
                Recommended Companion Fonts
              </h3>
              <p>{pairingsStyling.pairingNarrative}</p>
            </div>
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-[#18181B] dark:text-zinc-100">
                Scale, Spacing &amp; CSS Styling
              </h3>
              <p>{pairingsStyling.stylingNarrative}</p>
            </div>
          </div>

          {pairingsStyling.pairings.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {pairingsStyling.pairings.map((item) => (
                <a
                  key={item.font.id}
                  href={`/fonts/${item.font.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectFont(item.font);
                  }}
                  className="p-4 rounded-lg bg-[#FAFAFA] dark:bg-[#18181B] border border-slate-200/80 dark:border-[#27272A] hover:border-[#4F46E5] transition-colors flex flex-col justify-between gap-2 group"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-[#18181B] dark:text-zinc-100 group-hover:text-[#4F46E5] dark:group-hover:text-[#818CF8] transition-colors">
                      {item.font.name}
                    </span>
                    <span className="text-[#4F46E5] dark:text-[#818CF8] text-xs font-semibold">
                      {item.font.language} · {item.font.category}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-zinc-400">{item.reason}</p>
                </a>
              ))}
            </div>
          )}

          {/* Copyable HTML <link> Embed Snippet */}
          <div className="bg-[#18181B] dark:bg-[#09090B] rounded-lg border border-[#27272A] overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
              <span className="text-xs font-semibold text-slate-200 flex items-center gap-2">
                <Code2 className="w-4 h-4 text-[#818CF8]" />
                <span>HTML Embed (&lt;head&gt;)</span>
              </span>
              <button
                type="button"
                onClick={handleCopyEmbed}
                className="px-3 py-1.5 bg-white/10 hover:bg-white/15 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                {embedCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{embedCopied ? 'Copied' : 'Copy HTML'}</span>
              </button>
            </div>
            <pre className="p-4 text-xs text-slate-200 overflow-x-auto font-mono leading-relaxed">
              <code>{htmlEmbedSnippet}</code>
            </pre>
          </div>

          {/* Copyable CSS Snippet */}
          <div className="bg-[#18181B] dark:bg-[#09090B] rounded-lg border border-[#27272A] overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
              <span className="text-xs font-semibold text-slate-200 flex items-center gap-2">
                <Code2 className="w-4 h-4 text-[#818CF8]" />
                <span>CSS Usage</span>
              </span>
              <button
                type="button"
                onClick={handleCopyCss}
                className="px-3 py-1.5 bg-white/10 hover:bg-white/15 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                {cssCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{cssCopied ? 'Copied' : 'Copy CSS'}</span>
              </button>
            </div>
            <pre className="p-4 text-xs text-slate-200 overflow-x-auto font-mono leading-relaxed">
              <code>{pairingsStyling.cssSnippet}</code>
            </pre>
          </div>
        </section>

        {/* Section 5: Step-by-Step Installation & Usage Guide */}
        <section className="fontora-card p-8 sm:p-10 space-y-6">
          <div className="flex items-center gap-3 border-b border-slate-100 dark:border-[#27272A] pb-4">
            <div className="w-9 h-9 rounded-lg bg-[#FAFAFA] dark:bg-[#18181B] text-[#4F46E5] dark:text-[#818CF8] border border-slate-200 dark:border-[#27272A] flex items-center justify-center">
              <Monitor className="w-4 h-4" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#18181B] dark:text-zinc-100">
              Step-by-Step Installation &amp; Usage Guide
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#FAFAFA] dark:bg-[#18181B] p-6 rounded-lg border border-slate-200/80 dark:border-[#27272A] space-y-3">
              <div className="flex items-center gap-2 text-[#18181B] dark:text-zinc-100 font-bold text-base">
                <Monitor className="w-4 h-4 text-[#4F46E5] dark:text-[#818CF8]" />
                <h3>Desktop Setup (Windows &amp; macOS)</h3>
              </div>
              <ol className="list-decimal pl-5 space-y-2 text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">
                {installationGuide.desktopSteps.map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ol>
            </div>

            <div className="bg-[#FAFAFA] dark:bg-[#18181B] p-6 rounded-lg border border-slate-200/80 dark:border-[#27272A] space-y-3">
              <div className="flex items-center gap-2 text-[#18181B] dark:text-zinc-100 font-bold text-base">
                <Smartphone className="w-4 h-4 text-[#4F46E5] dark:text-[#818CF8]" />
                <h3>Mobile &amp; Web Setup (Android, iOS &amp; CSS)</h3>
              </div>
              <ol className="list-decimal pl-5 space-y-2 text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">
                {installationGuide.mobileWebSteps.map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ol>
            </div>
          </div>
        </section>
      </article>

      {/* Related Fonts */}
      {relatedFonts.length > 0 && (
        <div className="space-y-6 pt-4">
          <div className="border-b border-slate-200 dark:border-[#27272A] pb-4">
            <h2 className="text-2xl font-bold text-[#18181B] dark:text-zinc-100">Related Fonts</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {relatedFonts.map((related) => (
              <FontCard
                key={related.id}
                font={related}
                isFavorite={false}
                onToggleFavorite={onToggleFavorite}
                onSelectFont={onSelectFont}
                onDownload={onDownload}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
