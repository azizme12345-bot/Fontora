import { useState, useEffect } from 'react';
import { Font } from '../data/fonts';
import { FontCard } from '../components/FontCard';
import {
  getOverviewContent,
  getTechnicalSpecs,
  getUsageGuidelines,
  getSuggestedPairings,
} from '../utils/fontDetailsContent';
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
  Globe,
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
    .slice(0, 3);

  const overview = getOverviewContent(font);
  const specs = getTechnicalSpecs(font);
  const guidelines = getUsageGuidelines(font);
  const pairings = getSuggestedPairings(font, allFonts);

  const handleCopy = () => {
    navigator.clipboard.writeText(customText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyCss = () => {
    navigator.clipboard.writeText(guidelines.cssSnippet);
    setCssCopied(true);
    setTimeout(() => setCssCopied(false), 2000);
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
        <span>Back to Font Directory</span>
      </button>

      {/* Main Header Card */}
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
                  <span>Download Font ({font.fontFormat})</span>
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
              <div className="text-sm font-bold text-neutral-900 dark:text-neutral-100">{font.fontFormat} Typeface</div>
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
            <h2 className="font-bold text-neutral-900 dark:text-neutral-100 text-lg">Interactive Type Tester</h2>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-xs text-neutral-500 dark:text-neutral-400 font-semibold">Size: {fontSize}px</span>
                <input
                  type="range"
                  min="24"
                  max="72"
                  value={fontSize}
                  onChange={(e) => setFontSize(Number(e.target.value))}
                  className="w-32 accent-indigo-600 cursor-pointer"
                />
              </div>
              <button
                onClick={handleCopy}
                className="px-3.5 py-2 bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-800 dark:hover:bg-neutral-700 text-neutral-700 dark:text-neutral-200 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Text'}</span>
              </button>
            </div>
          </div>

          {/* Text Input */}
          <textarea
            rows={2}
            value={customText}
            onChange={(e) => setCustomText(e.target.value)}
            className={`w-full bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-2xl p-4 text-neutral-800 dark:text-neutral-100 text-sm focus:outline-hidden focus:ring-2 focus:ring-indigo-500 resize-none shadow-inner ${
              isRTL ? 'text-right leading-[2.0]' : 'text-left leading-relaxed'
            }`}
            dir={isRTL ? 'rtl' : 'ltr'}
          />

          {/* Rendered Preview Box */}
          <div className="bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-2xl p-8 sm:p-12 min-h-[220px] flex items-center justify-center overflow-x-auto">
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

          {/* License & Usage Clarification Notice */}
          <div className="bg-neutral-50 dark:bg-neutral-950 rounded-2xl p-4 sm:p-5 border border-neutral-200 dark:border-neutral-800 text-xs text-neutral-600 dark:text-neutral-400 flex items-start gap-3">
            <ShieldCheck className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <span className="font-bold text-neutral-900 dark:text-neutral-100">License Information: {font.license}</span>
              <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {font.license.toLowerCase().includes('sil open font license') ||
                font.license.toLowerCase().includes('apache') ||
                font.license.toLowerCase().includes('ubuntu')
                  ? 'This typeface is listed under an open-source font license allowing personal and commercial use.'
                  : 'This typeface is provided for free personal and general evaluation. For corporate trademarks or large commercial distributions, please verify terms with the original designer or foundry.'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Section 1: Detailed Overview & History */}
      <section className="bg-white dark:bg-neutral-900 rounded-3xl border border-neutral-200/90 dark:border-neutral-800 p-8 sm:p-10 shadow-xs space-y-6">
        <div className="flex items-center gap-3 border-b border-neutral-100 dark:border-neutral-800 pb-4">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 dark:text-neutral-100">
              {font.name} Overview &amp; Typography Background
            </h2>
            <p className="text-xs text-neutral-500 dark:text-neutral-400">
              Script heritage, design characteristics, and primary applications
            </p>
          </div>
        </div>

        <div className="space-y-4 text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
          <p>{overview.backgroundParagraph}</p>
          <p>{overview.useCasesParagraph}</p>
        </div>

        <div className="bg-neutral-50 dark:bg-neutral-950 rounded-2xl p-5 sm:p-6 border border-neutral-200/80 dark:border-neutral-800 space-y-3">
          <h3 className="text-sm font-bold text-neutral-900 dark:text-neutral-100 uppercase tracking-wider">
            Primary Use Cases for {font.name}
          </h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-neutral-600 dark:text-neutral-400">
            {overview.primaryUseCases.map((useCase, index) => (
              <li key={index} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
                <span>{useCase}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Section 2: Technical Specifications */}
      <section className="bg-white dark:bg-neutral-900 rounded-3xl border border-neutral-200/90 dark:border-neutral-800 p-8 sm:p-10 shadow-xs space-y-6">
        <div className="flex items-center gap-3 border-b border-neutral-100 dark:border-neutral-800 pb-4">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
            <Cpu className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 dark:text-neutral-100">
              Technical Specifications
            </h2>
            <p className="text-xs text-neutral-500 dark:text-neutral-400">
              Unicode compliance, file structure, weights, and licensing metadata
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="bg-neutral-50 dark:bg-neutral-950 p-4 rounded-2xl border border-neutral-200/80 dark:border-neutral-800">
            <div className="text-xs text-neutral-500 dark:text-neutral-400 font-medium">Supported Language &amp; Script</div>
            <div className="font-semibold text-neutral-900 dark:text-neutral-100 mt-1">
              {font.language} — {specs.scriptSystem}
            </div>
          </div>

          <div className="bg-neutral-50 dark:bg-neutral-950 p-4 rounded-2xl border border-neutral-200/80 dark:border-neutral-800">
            <div className="text-xs text-neutral-500 dark:text-neutral-400 font-medium">File Format &amp; Size</div>
            <div className="font-semibold text-neutral-900 dark:text-neutral-100 mt-1">
              {font.fontFormat} (TrueType / OpenType Outline) • {font.fileSize}
            </div>
          </div>

          <div className="bg-neutral-50 dark:bg-neutral-950 p-4 rounded-2xl border border-neutral-200/80 dark:border-neutral-800">
            <div className="text-xs text-neutral-500 dark:text-neutral-400 font-medium">Unicode Compliance &amp; Code Ranges</div>
            <div className="font-semibold text-neutral-900 dark:text-neutral-100 mt-1">
              {specs.encoding} ({specs.unicodeRanges})
            </div>
          </div>

          <div className="bg-neutral-50 dark:bg-neutral-950 p-4 rounded-2xl border border-neutral-200/80 dark:border-neutral-800">
            <div className="text-xs text-neutral-500 dark:text-neutral-400 font-medium">Text Direction &amp; Style Category</div>
            <div className="font-semibold text-neutral-900 dark:text-neutral-100 mt-1">
              {specs.direction} • {font.category}
            </div>
          </div>

          <div className="bg-neutral-50 dark:bg-neutral-950 p-4 rounded-2xl border border-neutral-200/80 dark:border-neutral-800">
            <div className="text-xs text-neutral-500 dark:text-neutral-400 font-medium">Available Font Weights</div>
            <div className="font-semibold text-neutral-900 dark:text-neutral-100 mt-1">
              {font.weights.join(', ')} ({font.weights.length} {font.weights.length === 1 ? 'style' : 'styles'})
            </div>
          </div>

          <div className="bg-neutral-50 dark:bg-neutral-950 p-4 rounded-2xl border border-neutral-200/80 dark:border-neutral-800">
            <div className="text-xs text-neutral-500 dark:text-neutral-400 font-medium">Designer / Foundry</div>
            <div className="font-semibold text-neutral-900 dark:text-neutral-100 mt-1">
              {font.designer}
            </div>
          </div>

          <div className="md:col-span-2 bg-neutral-50 dark:bg-neutral-950 p-4 rounded-2xl border border-neutral-200/80 dark:border-neutral-800">
            <div className="text-xs text-neutral-500 dark:text-neutral-400 font-medium">Character Shaping &amp; OpenType Features</div>
            <div className="font-semibold text-neutral-900 dark:text-neutral-100 mt-1">
              {specs.shapingFeatures}
            </div>
          </div>

          <div className="md:col-span-2 bg-neutral-50 dark:bg-neutral-950 p-4 rounded-2xl border border-neutral-200/80 dark:border-neutral-800">
            <div className="text-xs text-neutral-500 dark:text-neutral-400 font-medium">License Terms ({specs.licenseType})</div>
            <div className="text-neutral-700 dark:text-neutral-300 mt-1 leading-relaxed">
              {specs.commercialUseNote}
            </div>
          </div>
        </div>

        {font.tags.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 pt-2">
            <span className="text-xs font-semibold text-neutral-500 dark:text-neutral-400 mr-1">Keywords:</span>
            {font.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 text-xs font-medium rounded-lg border border-neutral-200/70 dark:border-neutral-700"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </section>

      {/* Section 3: Step-by-Step Installation Guide */}
      <section className="bg-white dark:bg-neutral-900 rounded-3xl border border-neutral-200/90 dark:border-neutral-800 p-8 sm:p-10 shadow-xs space-y-6">
        <div className="flex items-center gap-3 border-b border-neutral-100 dark:border-neutral-800 pb-4">
          <div className="w-10 h-10 rounded-xl bg-violet-50 dark:bg-violet-950/80 text-violet-600 dark:text-violet-400 flex items-center justify-center">
            <Monitor className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 dark:text-neutral-100">
              How to Install {font.name} ({font.fontFormat})
            </h2>
            <p className="text-xs text-neutral-500 dark:text-neutral-400">
              Step-by-step installation guide for Windows, macOS, Android, and iOS
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Windows */}
          <div className="bg-neutral-50 dark:bg-neutral-950 p-6 rounded-2xl border border-neutral-200/80 dark:border-neutral-800 space-y-3">
            <div className="flex items-center gap-2 text-neutral-900 dark:text-neutral-100 font-bold text-base">
              <Monitor className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <h3>Windows 10 / 11</h3>
            </div>
            <ol className="list-decimal pl-5 space-y-2 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
              <li>Click the <strong>Download Font ({font.fontFormat})</strong> button above to save the font file to your Downloads folder.</li>
              <li>Locate the downloaded <code className="bg-neutral-200/70 dark:bg-neutral-800 px-1.5 py-0.5 rounded text-xs font-mono">.{font.fontFormat.toLowerCase()}</code> file and double-click to open Windows Font Viewer.</li>
              <li>Click <strong>Install</strong> (or right-click the file and choose <strong>Install for all users</strong> for Adobe &amp; Office apps).</li>
              <li>Restart Photoshop, Microsoft Word, or CorelDRAW so {font.name} appears in your font dropdown.</li>
            </ol>
          </div>

          {/* macOS */}
          <div className="bg-neutral-50 dark:bg-neutral-950 p-6 rounded-2xl border border-neutral-200/80 dark:border-neutral-800 space-y-3">
            <div className="flex items-center gap-2 text-neutral-900 dark:text-neutral-100 font-bold text-base">
              <Monitor className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <h3>macOS (Font Book)</h3>
            </div>
            <ol className="list-decimal pl-5 space-y-2 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
              <li>Download the {font.name} {font.fontFormat} file to your Mac.</li>
              <li>Double-click the font file in Finder to preview it inside Apple <strong>Font Book</strong>.</li>
              <li>Press the <strong>Install</strong> button at the bottom of the preview window.</li>
              <li>Once validated, {font.name} becomes immediately available across Pages, Keynote, Figma Desktop, and Adobe Creative Cloud.</li>
            </ol>
          </div>

          {/* Android */}
          <div className="bg-neutral-50 dark:bg-neutral-950 p-6 rounded-2xl border border-neutral-200/80 dark:border-neutral-800 space-y-3">
            <div className="flex items-center gap-2 text-neutral-900 dark:text-neutral-100 font-bold text-base">
              <Smartphone className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <h3>Android (PixelLab, CapCut, InShot)</h3>
            </div>
            <ol className="list-decimal pl-5 space-y-2 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
              <li>Tap <strong>Download Font ({font.fontFormat})</strong> in Chrome or your mobile browser to save the file into your internal <strong>Downloads</strong> folder.</li>
              <li>Open your editing app (such as PixelLab, CapCut, Alight Motion, or Canva).</li>
              <li>Go to <strong>Text → Font → My Fonts / Import Font</strong> and select the <code className="bg-neutral-200/70 dark:bg-neutral-800 px-1.5 py-0.5 rounded text-xs font-mono">.{font.fontFormat.toLowerCase()}</code> file from Downloads.</li>
              <li>Select {font.name} from your custom fonts tab and test your text with proper spacing.</li>
            </ol>
          </div>

          {/* iOS */}
          <div className="bg-neutral-50 dark:bg-neutral-950 p-6 rounded-2xl border border-neutral-200/80 dark:border-neutral-800 space-y-3">
            <div className="flex items-center gap-2 text-neutral-900 dark:text-neutral-100 font-bold text-base">
              <Smartphone className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <h3>iPhone &amp; iPad (iOS / iPadOS)</h3>
            </div>
            <ol className="list-decimal pl-5 space-y-2 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
              <li>Download the {font.fontFormat} file in Safari; it saves automatically into the Apple <strong>Files</strong> app under Downloads.</li>
              <li>Install a free font manager app from the App Store (such as iFont or Font Diner) or import directly inside apps like Phonto, Procreate, or CapCut.</li>
              <li>If using a system profile installer, open <strong>Settings → General → VPN &amp; Device Management</strong> to approve the font profile.</li>
              <li>Select {font.name} inside your design or document app.</li>
            </ol>
          </div>
        </div>
      </section>

      {/* Section 4: Usage Guidelines & Typography Pairing */}
      <section className="bg-white dark:bg-neutral-900 rounded-3xl border border-neutral-200/90 dark:border-neutral-800 p-8 sm:p-10 shadow-xs space-y-8">
        <div className="flex items-center gap-3 border-b border-neutral-100 dark:border-neutral-800 pb-4">
          <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/80 text-amber-600 dark:text-amber-400 flex items-center justify-center">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 dark:text-neutral-100">
              Usage Guidelines &amp; Typography Pairing
            </h2>
            <p className="text-xs text-neutral-500 dark:text-neutral-400">
              Best practices for graphic design, web publishing, and font combinations
            </p>
          </div>
        </div>

        {/* Recommended Sizing Snapshot */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-neutral-50 dark:bg-neutral-950 p-4 rounded-2xl border border-neutral-200/80 dark:border-neutral-800">
            <div className="text-xs text-neutral-500 dark:text-neutral-400 font-medium">Recommended Line Height</div>
            <div className="text-base font-bold text-neutral-900 dark:text-neutral-100 mt-1">{guidelines.recommendedLineHeight}</div>
          </div>
          <div className="bg-neutral-50 dark:bg-neutral-950 p-4 rounded-2xl border border-neutral-200/80 dark:border-neutral-800">
            <div className="text-xs text-neutral-500 dark:text-neutral-400 font-medium">Body / Reading Scale</div>
            <div className="text-base font-bold text-neutral-900 dark:text-neutral-100 mt-1">{guidelines.recommendedBodySize}</div>
          </div>
          <div className="bg-neutral-50 dark:bg-neutral-950 p-4 rounded-2xl border border-neutral-200/80 dark:border-neutral-800">
            <div className="text-xs text-neutral-500 dark:text-neutral-400 font-medium">Headline / Display Scale</div>
            <div className="text-base font-bold text-neutral-900 dark:text-neutral-100 mt-1">{guidelines.recommendedHeadingSize}</div>
          </div>
        </div>

        {/* Design & Web Publishing Best Practices */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <h3 className="font-bold text-neutral-900 dark:text-neutral-100 text-base flex items-center gap-2">
              <Layers className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <span>Design &amp; Print Best Practices</span>
            </h3>
            <ul className="space-y-2.5 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
              {guidelines.designTips.map((tip, index) => (
                <li key={index} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="font-bold text-neutral-900 dark:text-neutral-100 text-base flex items-center gap-2">
              <Globe className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <span>Web Publishing Guidelines</span>
            </h3>
            <ul className="space-y-2.5 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
              {guidelines.webPublishingTips.map((tip, index) => (
                <li key={index} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Copyable CSS Implementation Snippet */}
        <div className="bg-neutral-900 dark:bg-neutral-950 rounded-2xl border border-neutral-800 overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-neutral-800 bg-neutral-900/90">
            <span className="text-xs font-semibold text-neutral-300 flex items-center gap-2">
              <Code2 className="w-4 h-4 text-indigo-400" />
              <span>Web CSS Usage Snippet</span>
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
            <code>{guidelines.cssSnippet}</code>
          </pre>
        </div>

        {/* Typography Pairing Recommendations */}
        {pairings.length > 0 && (
          <div className="space-y-3 pt-2 border-t border-neutral-100 dark:border-neutral-800">
            <h3 className="font-bold text-neutral-900 dark:text-neutral-100 text-base">
              Recommended Typography Pairings
            </h3>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              Combine {font.name} with these complementary typefaces for balanced hierarchy in multilingual and editorial projects:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {pairings.map((paired) => (
                <a
                  key={paired.id}
                  href={`/fonts/${paired.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectFont(paired);
                  }}
                  className="p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200/80 dark:border-neutral-800 hover:border-indigo-300 dark:hover:border-indigo-600 transition-colors flex flex-col justify-between gap-2 group"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-neutral-900 dark:text-neutral-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                      {paired.name}
                    </span>
                    <span className="px-2.5 py-0.5 bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 text-xs font-semibold rounded-full">
                      {paired.language} • {paired.category}
                    </span>
                  </div>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">
                    Pairs cleanly with {font.name} when separating {paired.language === font.language ? 'display headings from body copy' : `${font.language} content from ${paired.language} UI labels`}.
                  </p>
                </a>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Related Fonts */}
      {relatedFonts.length > 0 && (
        <div className="space-y-6 pt-6">
          <div className="border-b border-neutral-200 dark:border-neutral-800 pb-4">
            <h2 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">Related {font.language} Fonts</h2>
            <p className="text-neutral-500 dark:text-neutral-400 text-sm">More typefaces from the same linguistic family</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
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
