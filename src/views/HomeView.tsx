import { useMemo, useState } from 'react';
import { Font } from '../data/fonts';
import { FontCard } from '../components/FontCard';
import { SeoHelpfulContent } from '../components/SeoHelpfulContent';
import { TYPOGRAPHY_GUIDES } from '../data/guides';
import {
  Search,
  ArrowRight,
  ShieldCheck,
  Zap,
  Globe2,
  Clock,
  RotateCcw,
} from 'lucide-react';

interface HomeViewProps {
  fonts: Font[];
  favorites: string[];
  onToggleFavorite: (fontId: string, e: React.MouseEvent) => void;
  onSelectFont: (font: Font) => void;
  onDownload: (font: Font, e?: React.MouseEvent) => void;
  navigate: (route: string, params?: any) => void;
  onOpenSearch: () => void;
}

const LANGUAGE_FILTERS = [
  { name: 'All', label: 'All Fonts' },
  { name: 'Urdu', label: 'Urdu (اردو)' },
  { name: 'Arabic', label: 'Arabic (عربي)' },
  { name: 'Hindi', label: 'Hindi (हिन्दी)' },
  { name: 'English', label: 'English' },
  { name: 'Roman Urdu', label: 'Roman Urdu' },
];

export function HomeView({
  fonts,
  favorites,
  onToggleFavorite,
  onSelectFont,
  onDownload,
  navigate,
}: HomeViewProps) {
  const [selectedLanguage, setSelectedLanguage] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [customText, setCustomText] = useState<string>('');
  const [previewSize, setPreviewSize] = useState<number>(22);

  const popularFonts = useMemo(
    () => fonts.filter((f) => f.isPopular || f.popularity > 90),
    [fonts]
  );

  const filteredFonts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const base =
      selectedLanguage === 'All'
        ? q
          ? fonts
          : popularFonts
        : fonts.filter((f) => f.language === selectedLanguage);

    if (!q) return base;

    return base.filter(
      (f) =>
        f.name.toLowerCase().includes(q) ||
        f.designer.toLowerCase().includes(q) ||
        f.category.toLowerCase().includes(q) ||
        f.language.toLowerCase().includes(q)
    );
  }, [fonts, popularFonts, selectedLanguage, searchQuery]);

  const hasCustomControls =
    searchQuery.trim() !== '' || customText.trim() !== '' || previewSize !== 22;

  const handleReset = () => {
    setSearchQuery('');
    setCustomText('');
    setPreviewSize(22);
    setSelectedLanguage('All');
  };

  return (
    <div className="space-y-12 pb-16">
      {/* Sleek Modern Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-2">
        <div className="max-w-3xl space-y-4">
          <p className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/12 text-indigo-600 dark:text-indigo-400 border border-indigo-500/25">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" aria-hidden="true" />
            Free &amp; Open-Source Multilingual Typefaces
          </p>

          <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold text-zinc-900 dark:text-zinc-50 tracking-tight leading-[1.08] text-balance">
            Curated fonts built for{' '}
            <span className="bg-gradient-to-r from-indigo-500 via-sky-500 to-emerald-400 bg-clip-text text-transparent">
              modern design.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed">
            Test, compare, and download high-craft Urdu, Arabic, Hindi, English, and Roman Urdu fonts with instant live previews, one-click CSS snippets, and verified licenses.
          </p>
        </div>
      </section>

      {/* Interactive Live Type Tester Toolbar (non-sticky on mobile, sticky on desktop) */}
      <section
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        aria-label="Font search and live preview controls"
      >
        <div className="md:sticky md:top-[72px] z-40 bg-white/95 dark:bg-[#121215]/95 backdrop-blur-md border border-zinc-200 dark:border-zinc-800 rounded-2xl p-3.5 sm:p-4 shadow-xl shadow-black/5 dark:shadow-black/35 space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-[1fr_1.5fr_auto] gap-3 items-center">
            {/* Search Input */}
            <div className="relative">
              <Search
                className="w-4 h-4 text-zinc-400 dark:text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={`Search ${fonts.length} fonts or designers...`}
                aria-label="Search fonts or designers"
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#18181B] text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 text-sm focus:border-indigo-500 focus:outline-hidden transition-colors"
              />
            </div>

            {/* Live Preview Text Input */}
            <input
              type="text"
              value={customText}
              onChange={(e) => setCustomText(e.target.value)}
              placeholder="Type here to preview live (English / اردو / عربي / हिन्दी)..."
              aria-label="Custom live preview text"
              className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#18181B] text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 text-sm focus:border-indigo-500 focus:outline-hidden transition-colors"
            />

            {/* Size Slider */}
            <div className="flex items-center justify-between md:justify-start gap-2.5 px-3 py-2 rounded-xl bg-zinc-50 dark:bg-[#18181B] border border-zinc-200 dark:border-zinc-800 text-xs font-mono text-zinc-600 dark:text-zinc-400">
              <span className="tabular-nums w-9 shrink-0">{previewSize}px</span>
              <input
                type="range"
                min={18}
                max={42}
                value={previewSize}
                onChange={(e) => setPreviewSize(Number(e.target.value))}
                aria-label="Font preview size"
                className="w-full md:w-24 accent-indigo-500 cursor-pointer"
              />
            </div>
          </div>

          {/* Script Filter Tabs */}
          <div className="flex items-center justify-between gap-3 pt-3 border-t border-zinc-200/80 dark:border-zinc-800">
            <div
              className="flex items-center gap-2 overflow-x-auto pb-0.5"
              role="tablist"
              aria-label="Filter fonts by language"
            >
              {LANGUAGE_FILTERS.map((item) => {
                const isActive = selectedLanguage === item.name;
                return (
                  <button
                    key={item.name}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedLanguage(item.name)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 border ${
                      isActive
                        ? 'bg-zinc-900 text-white border-zinc-900 dark:bg-zinc-100 dark:text-zinc-950 dark:border-zinc-100'
                        : 'bg-zinc-100/80 text-zinc-600 border-zinc-200 hover:text-zinc-900 dark:bg-[#18181B] dark:text-zinc-400 dark:border-zinc-800 dark:hover:text-zinc-100'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            {hasCustomControls && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer shrink-0"
                title="Reset filters and preview"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Reset</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Featured / Live Filtered Fonts Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-end justify-between border-b border-zinc-200 dark:border-zinc-800 pb-4 gap-4">
          <div>
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 tracking-tight">
              {selectedLanguage === 'All'
                ? searchQuery.trim()
                  ? `Search Results (${filteredFonts.length})`
                  : 'Featured Typefaces'
                : `${selectedLanguage} Fonts (${filteredFonts.length})`}
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 text-xs sm:text-sm mt-1">
              Hand-picked typefaces ready for live preview, CSS copy, and instant download
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              navigate(
                selectedLanguage === 'All'
                  ? 'fonts'
                  : `${selectedLanguage.toLowerCase().replace(/\s+/g, '-')}-fonts`
              )
            }
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition-colors cursor-pointer group whitespace-nowrap shrink-0"
          >
            <span>{selectedLanguage === 'All' ? 'All Fonts' : `All ${selectedLanguage}`}</span>
            <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>

        {filteredFonts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredFonts.slice(0, 9).map((font) => (
              <FontCard
                key={font.id}
                font={font}
                isFavorite={favorites.includes(font.id)}
                onToggleFavorite={onToggleFavorite}
                onSelectFont={onSelectFont}
                onDownload={onDownload}
                customPreviewText={customText}
                previewSize={previewSize !== 22 ? previewSize : undefined}
              />
            ))}
          </div>
        ) : (
          <div className="fontora-card p-10 text-center space-y-3">
            <p className="text-base font-bold text-zinc-900 dark:text-zinc-100">
              No matching fonts found
            </p>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Try another keyword or clear your filters to browse all {fonts.length} typefaces.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Filters</span>
            </button>
          </div>
        )}
      </section>

      {/* Slim Trust & Highlights Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="fontora-card py-4 px-5 sm:px-6 flex flex-wrap items-center justify-around gap-4 text-xs text-zinc-800 dark:text-zinc-200">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-indigo-500 dark:text-indigo-400" />
            <span className="font-semibold">SIL Open Font License &amp; Free Use</span>
          </div>
          <span className="hidden sm:inline-block text-zinc-300 dark:text-zinc-700" aria-hidden="true">·</span>
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-indigo-500 dark:text-indigo-400" />
            <span className="font-semibold">Direct TTF / OTF Downloads</span>
          </div>
          <span className="hidden sm:inline-block text-zinc-300 dark:text-zinc-700" aria-hidden="true">·</span>
          <div className="flex items-center gap-2">
            <Globe2 className="w-4 h-4 text-indigo-500 dark:text-indigo-400" />
            <span className="font-semibold">5 Script Families &amp; Zero Registration</span>
          </div>
        </div>
      </section>

      {/* Featured Typography Guides Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-end justify-between border-b border-zinc-200 dark:border-zinc-800 pb-4 gap-4">
          <div>
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 tracking-tight">
              Typography Guides &amp; Tutorials
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 text-xs sm:text-sm mt-1">
              Original articles on Urdu Nastaleeq, Arabic scripts, Devanagari shaping, CSS performance, and font licensing
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('guides')}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-white text-white dark:text-zinc-950 text-xs font-semibold transition-colors cursor-pointer group whitespace-nowrap shrink-0"
          >
            <span>All Guides</span>
            <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {TYPOGRAPHY_GUIDES.slice(0, 4).map((guide) => (
            <a
              key={guide.slug}
              href={`/guides/${guide.slug}`}
              onClick={(e) => {
                e.preventDefault();
                navigate(`guides/${guide.slug}`);
              }}
              className="fontora-card fontora-card-hover p-5 flex flex-col justify-between gap-4 group"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-semibold text-indigo-600 dark:text-indigo-400">
                    {guide.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-zinc-500 dark:text-zinc-400">
                    <Clock className="w-3 h-3" />
                    {guide.readTime}
                  </span>
                </div>
                <h3 className="font-bold text-sm text-zinc-900 dark:text-zinc-100 leading-snug group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {guide.shortTitle}
                </h3>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed line-clamp-3">
                  {guide.excerpt}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400 pt-2 border-t border-zinc-100 dark:border-zinc-800">
                <span>Read article</span>
                <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 transition-transform" />
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* Bilingual SEO Helpful Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SeoHelpfulContent />
      </section>
    </div>
  );
}
