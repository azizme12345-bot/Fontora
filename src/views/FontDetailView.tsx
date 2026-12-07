import { useState, useEffect } from 'react';
import { Font } from '../data/fonts';
import { FontCard } from '../components/FontCard';
import { getRichFontDetailContent } from '../utils/fontDetailsContent';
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
} from 'lucide-react';

interface FontDetailViewProps {
  font: Font;
  allFonts: Font[];
  isFavorite: boolean;
  onToggleFavorite: (fontId: string, e: React.MouseEvent) => void;
  onSelectFont: (font: Font) => void;
  onDownload: (font: Font, e: React.MouseEvent) => void;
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
  const [fontSize, setFontSize] = useState(42);
  const [copied, setCopied] = useState(false);
  const [cssCopied, setCssCopied] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  useEffect(() => {
    setCustomText(font.previewText);
  }, [font.id, font.previewText]);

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

  const handleDownload = (e: React.MouseEvent) => {
    setDownloaded(true);
    onDownload(font, e);
    setTimeout(() => setDownloaded(false), 2500);
  };

  const isRTL = font.language === 'Urdu' || font.language === 'Arabic';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Back Button */}
      <button
        onClick={() => navigate('fonts')}
        className="flex items-center gap-2 text-sm font-semibold text-neutral-600 dark:text-neutral-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>All Fonts</span>
      </button>

      {/* Main Header Card & Interactive Tester */}
      <div className="bg-white dark:bg-neutral-900 rounded-3xl border border-neutral-200/90 dark:border-neutral-800 shadow-xl overflow-hidden">
        <div className="p-8 sm:p-12 bg-gradient-to-br from-indigo-50/50 via-white to-white dark:from-indigo-950/30 dark:via-neutral-900 dark:to-neutral-900 border-b border-neutral-200 dark:border-neutral-800 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 bg-indigo-100 text-indigo-700 dark:bg-indigo-950/80 dark:text-indigo-300 text-xs font-semibold rounded-full">
                {font.language}
              </span>
              <span className="px-3 py-1 bg-neutral-200 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300 text-xs font-medium rounded-full">
                {font.category}
              </span>
              <span className="px-3 py-1 bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300 text-xs font-medium rounded-full flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> {font.license}
              </span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black text-neutral-900 dark:text-neutral-100 tracking-tight">
              {font.name}
            </h1>
            <p className="text-neutral-600 dark:text-neutral-400 text-base max-w-2xl leading-relaxed">
              {font.description}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            <button
              onClick={(e) => onToggleFavorite(font.id, e)}
              className={`p-3.5 rounded-2xl border transition-all flex items-center gap-2 text-sm font-semibold cursor-pointer ${
                isFavorite
                  ? 'bg-rose-50 text-rose-500 border-rose-200 dark:bg-rose-950/60 dark:border-rose-800'
                  : 'bg-white text-neutral-700 border-neutral-300 hover:bg-neutral-50 dark:bg-neutral-800 dark:text-neutral-200 dark:border-neutral-700 dark:hover:bg-neutral-700'
              }`}
            >
              <Heart className={`w-5 h-5 ${isFavorite ? 'fill-rose-500' : ''}`} />
              <span>{isFavorite ? 'Saved' : 'Favorite'}</span>
            </button>

            <button
              onClick={handleDownload}
              className={`px-6 py-3.5 rounded-2xl text-sm font-bold transition-all shadow-lg flex items-center gap-2 cursor-pointer ${
                downloaded
                  ? 'bg-emerald-600 text-white'
                  : 'bg-indigo-600 hover:bg-indigo-500 text-white'
              }`}
            >
              {downloaded ? (
                <>
                  <Check className="w-5 h-5" />
                  <span>Downloading...</span>
                </>
              ) : (
                <>
                  <Download className="w-5 h-5" />
                  <span>Download ({font.fontFormat})</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Font Metadata Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 p-6 sm:p-8 bg-neutral-50/70 dark:bg-neutral-950/60 border-b border-neutral-200 dark:border-neutral-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 flex items-center justify-center text-indigo-600 dark:text-indigo-400 shadow-2xs">
              <User className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs text-neutral-500 dark:text-neutral-400 font-medium">Designer</div>
              <div className="text-sm font-bold text-neutral-900 dark:text-neutral-100">{font.designer}</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 flex items-center justify-center text-indigo-600 dark:text-indigo-400 shadow-2xs">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs text-neutral-500 dark:text-neutral-400 font-medium">Format</div>
              <div className="text-sm font-bold text-neutral-900 dark:text-neutral-100">{font.fontFormat}</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 flex items-center justify-center text-indigo-600 dark:text-indigo-400 shadow-2xs">
              <HardDrive className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs text-neutral-500 dark:text-neutral-400 font-medium">File Size</div>
              <div className="text-sm font-bold text-neutral-900 dark:text-neutral-100">{font.fileSize}</div>
            </div>
          </div>
        </div>

        {/* Live Preview Testing Box */}
        <div className="p-8 sm:p-12 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h2 className="font-bold text-neutral-900 dark:text-neutral-100 text-lg">Type Tester</h2>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-xs text-neutral-500 dark:text-neutral-400 font-semibold">Size: {fontSize}px</span>
                <input
                  type="range"
                  min="24"
                  max="72"
                  value={fontSize}
                  onChange={(e) => setFontSize(Number(e.target.value))}
                  aria-label="Preview font size"
                  className="w-32 accent-indigo-600 cursor-pointer"
                />
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="px-3.5 py-2 bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-800 dark:hover:bg-neutral-700 text-neutral-700 dark:text-neutral-200 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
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
            className={`w-full bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-2xl p-4 text-neutral-800 dark:text-neutral-100 text-sm focus:outline-hidden focus:ring-2 focus:ring-indigo-500 resize-none shadow-inner ${
              isRTL ? 'text-right leading-[2.0]' : 'text-left leading-relaxed'
            }`}
            dir={isRTL ? 'rtl' : 'ltr'}
          />

          <div className="bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-2xl p-8 sm:p-12 min-h-[200px] flex items-center justify-center overflow-x-auto">
            <div
              className="w-full text-neutral-900 dark:text-neutral-100 text-center transition-all"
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

      {/* Rich Structured Article Sections */}
      <article className="space-y-10">
        {/* Section 1: Font Overview & History */}
        <section className="bg-white dark:bg-neutral-900 rounded-3xl border border-neutral-200/90 dark:border-neutral-800 p-8 sm:p-10 shadow-xs space-y-6">
          <div className="flex items-center gap-3 border-b border-neutral-100 dark:border-neutral-800 pb-4">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
              <BookOpen className="w-5 h-5" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 dark:text-neutral-100">
              Font Overview &amp; History
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-neutral-900 dark:text-neutral-100 uppercase tracking-wider">
                Script Heritage &amp; Origin
              </h3>
              <p>{overviewHistory.heritageParagraph}</p>
            </div>
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-neutral-900 dark:text-neutral-100 uppercase tracking-wider">
                Release Profile &amp; Licensing
              </h3>
              <p>{overviewHistory.releaseProfileParagraph}</p>
            </div>
          </div>
        </section>

        {/* Section 2: Typography Features & Design Style */}
        <section className="bg-white dark:bg-neutral-900 rounded-3xl border border-neutral-200/90 dark:border-neutral-800 p-8 sm:p-10 shadow-xs space-y-6">
          <div className="flex items-center gap-3 border-b border-neutral-100 dark:border-neutral-800 pb-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <Cpu className="w-5 h-5" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 dark:text-neutral-100">
              Typography Features &amp; Design Style
            </h2>
          </div>

          <div className="space-y-2 text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
            <h3 className="text-sm font-bold text-neutral-900 dark:text-neutral-100 uppercase tracking-wider">
              Visual Anatomy &amp; Weight Architecture
            </h3>
            <p>{typographyStyle.anatomyParagraph}</p>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-bold text-neutral-900 dark:text-neutral-100 uppercase tracking-wider">
              Technical Encoding &amp; Script Support
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="bg-neutral-50 dark:bg-neutral-950 p-4 rounded-2xl border border-neutral-200/80 dark:border-neutral-800">
                <div className="text-xs text-neutral-500 dark:text-neutral-400 font-medium">Script &amp; Direction</div>
                <div className="font-semibold text-neutral-900 dark:text-neutral-100 mt-1">
                  {typographyStyle.specs.scriptSystem} • {typographyStyle.specs.direction}
                </div>
              </div>
              <div className="bg-neutral-50 dark:bg-neutral-950 p-4 rounded-2xl border border-neutral-200/80 dark:border-neutral-800">
                <div className="text-xs text-neutral-500 dark:text-neutral-400 font-medium">Weights &amp; Format</div>
                <div className="font-semibold text-neutral-900 dark:text-neutral-100 mt-1">
                  {typographyStyle.specs.weightSummary} • {font.fontFormat}
                </div>
              </div>
              <div className="bg-neutral-50 dark:bg-neutral-950 p-4 rounded-2xl border border-neutral-200/80 dark:border-neutral-800">
                <div className="text-xs text-neutral-500 dark:text-neutral-400 font-medium">Unicode Ranges</div>
                <div className="font-semibold text-neutral-900 dark:text-neutral-100 mt-1">
                  {typographyStyle.specs.encoding}: {typographyStyle.specs.unicodeRanges}
                </div>
              </div>
              <div className="bg-neutral-50 dark:bg-neutral-950 p-4 rounded-2xl border border-neutral-200/80 dark:border-neutral-800">
                <div className="text-xs text-neutral-500 dark:text-neutral-400 font-medium">OpenType Shaping</div>
                <div className="font-semibold text-neutral-900 dark:text-neutral-100 mt-1">
                  {typographyStyle.specs.shapingFeatures}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Ideal Use Cases */}
        <section className="bg-white dark:bg-neutral-900 rounded-3xl border border-neutral-200/90 dark:border-neutral-800 p-8 sm:p-10 shadow-xs space-y-6">
          <div className="flex items-center gap-3 border-b border-neutral-100 dark:border-neutral-800 pb-4">
            <div className="w-10 h-10 rounded-xl bg-sky-50 dark:bg-sky-950/80 text-sky-600 dark:text-sky-400 flex items-center justify-center">
              <Briefcase className="w-5 h-5" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 dark:text-neutral-100">
              Ideal Use Cases
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-neutral-900 dark:text-neutral-100 uppercase tracking-wider">
                Web Design &amp; Branding
              </h3>
              <p>{idealUseCases.digitalBrandingParagraph}</p>
            </div>
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-neutral-900 dark:text-neutral-100 uppercase tracking-wider">
                Print &amp; Creative Media
              </h3>
              <p>{idealUseCases.printCreativeParagraph}</p>
            </div>
          </div>

          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-neutral-600 dark:text-neutral-300 bg-neutral-50 dark:bg-neutral-950 rounded-2xl p-5 border border-neutral-200/80 dark:border-neutral-800">
            {idealUseCases.useCaseBullets.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Section 4: Pairings & Styling Recommendations */}
        <section className="bg-white dark:bg-neutral-900 rounded-3xl border border-neutral-200/90 dark:border-neutral-800 p-8 sm:p-10 shadow-xs space-y-6">
          <div className="flex items-center gap-3 border-b border-neutral-100 dark:border-neutral-800 pb-4">
            <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/80 text-amber-600 dark:text-amber-400 flex items-center justify-center">
              <Layers className="w-5 h-5" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 dark:text-neutral-100">
              Pairings &amp; Styling Recommendations
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-neutral-900 dark:text-neutral-100 uppercase tracking-wider">
                Recommended Companion Fonts
              </h3>
              <p>{pairingsStyling.pairingNarrative}</p>
            </div>
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-neutral-900 dark:text-neutral-100 uppercase tracking-wider">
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
                  className="p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200/80 dark:border-neutral-800 hover:border-indigo-300 dark:hover:border-indigo-600 transition-colors flex flex-col justify-between gap-2 group"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-neutral-900 dark:text-neutral-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                      {item.font.name}
                    </span>
                    <span className="px-2.5 py-0.5 bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 text-xs font-semibold rounded-full">
                      {item.font.language} • {item.font.category}
                    </span>
                  </div>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">{item.reason}</p>
                </a>
              ))}
            </div>
          )}

          {/* Copyable CSS Snippet */}
          <div className="bg-neutral-900 dark:bg-neutral-950 rounded-2xl border border-neutral-800 overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-neutral-800 bg-neutral-900/90">
              <span className="text-xs font-semibold text-neutral-300 flex items-center gap-2">
                <Code2 className="w-4 h-4 text-indigo-400" />
                <span>CSS Usage</span>
              </span>
              <button
                type="button"
                onClick={handleCopyCss}
                className="px-3 py-1.5 bg-neutral-800 hover:bg-neutral-700 text-neutral-200 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                {cssCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{cssCopied ? 'Copied' : 'Copy CSS'}</span>
              </button>
            </div>
            <pre className="p-4 text-xs text-neutral-300 overflow-x-auto font-mono leading-relaxed">
              <code>{pairingsStyling.cssSnippet}</code>
            </pre>
          </div>
        </section>

        {/* Section 5: Step-by-Step Installation & Usage Guide */}
        <section className="bg-white dark:bg-neutral-900 rounded-3xl border border-neutral-200/90 dark:border-neutral-800 p-8 sm:p-10 shadow-xs space-y-6">
          <div className="flex items-center gap-3 border-b border-neutral-100 dark:border-neutral-800 pb-4">
            <div className="w-10 h-10 rounded-xl bg-violet-50 dark:bg-violet-950/80 text-violet-600 dark:text-violet-400 flex items-center justify-center">
              <Monitor className="w-5 h-5" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 dark:text-neutral-100">
              Step-by-Step Installation &amp; Usage Guide
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-neutral-50 dark:bg-neutral-950 p-6 rounded-2xl border border-neutral-200/80 dark:border-neutral-800 space-y-3">
              <div className="flex items-center gap-2 text-neutral-900 dark:text-neutral-100 font-bold text-base">
                <Monitor className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <h3>Desktop Setup (Windows &amp; macOS)</h3>
              </div>
              <ol className="list-decimal pl-5 space-y-2 text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                {installationGuide.desktopSteps.map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ol>
            </div>

            <div className="bg-neutral-50 dark:bg-neutral-950 p-6 rounded-2xl border border-neutral-200/80 dark:border-neutral-800 space-y-3">
              <div className="flex items-center gap-2 text-neutral-900 dark:text-neutral-100 font-bold text-base">
                <Smartphone className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <h3>Mobile &amp; Web Setup (Android, iOS &amp; CSS)</h3>
              </div>
              <ol className="list-decimal pl-5 space-y-2 text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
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
          <div className="border-b border-neutral-200 dark:border-neutral-800 pb-4">
            <h2 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">Related Fonts</h2>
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
