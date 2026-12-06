import { useState } from 'react';
import { Font } from '../data/fonts';
import { FontCard } from '../components/FontCard';
import { LivePreviewTool } from '../components/LivePreviewTool';
import { SeoHelpfulContent } from '../components/SeoHelpfulContent';
import { Search, Sparkles, ArrowRight, ShieldCheck, Zap, Globe2 } from 'lucide-react';

interface HomeViewProps {
  fonts: Font[];
  favorites: string[];
  onToggleFavorite: (fontId: string, e: React.MouseEvent) => void;
  onSelectFont: (font: Font) => void;
  onDownload: (font: Font, e?: React.MouseEvent) => void;
  navigate: (route: string, params?: any) => void;
  onOpenSearch: () => void;
}

export function HomeView({
  fonts,
  favorites,
  onToggleFavorite,
  onSelectFont,
  onDownload,
  navigate,
  onOpenSearch,
}: HomeViewProps) {
  const [selectedLanguage, setSelectedLanguage] = useState<string>('All');

  const popularFonts = fonts.filter((f) => f.isPopular || f.popularity > 90);
  const filteredFonts = selectedLanguage === 'All'
    ? popularFonts
    : fonts.filter((f) => f.language === selectedLanguage);

  return (
    <div className="space-y-10 pb-14">
      {/* Redesigned Typography Hero Section */}
      <section className="relative overflow-hidden border-b border-neutral-200/80 dark:border-neutral-800/90 bg-gradient-to-b from-indigo-50/80 via-white to-neutral-50/40 dark:from-indigo-950/35 dark:via-neutral-950 dark:to-neutral-950 transition-colors">
        {/* Subtle Architectural Grid & Gradient Glow */}
        <div className="absolute inset-0 bg-grid-pattern pointer-events-none opacity-70 dark:opacity-50" aria-hidden="true" />
        <div
          className="absolute -top-24 left-1/2 -translate-x-1/2 w-[680px] h-[280px] rounded-full bg-gradient-to-r from-indigo-400/20 via-violet-400/20 to-sky-400/15 dark:from-indigo-600/20 dark:via-violet-600/20 dark:to-sky-600/10 blur-3xl pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-12 sm:pt-16 sm:pb-14">
          <div className="text-center max-w-3xl mx-auto space-y-5">
            {/* Eyebrow Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 dark:bg-neutral-900/80 backdrop-blur-md text-indigo-700 dark:text-indigo-300 text-xs font-semibold border border-indigo-200/80 dark:border-indigo-500/30 shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
              <span>Multilingual Typography Platform</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-neutral-900 dark:text-white tracking-tight leading-[1.1] text-balance">
              Find the{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-500 dark:from-indigo-400 dark:via-violet-400 dark:to-sky-400">
                Perfect Font
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-sm sm:text-lg text-neutral-600 dark:text-neutral-300 max-w-xl mx-auto leading-relaxed">
              Discover, preview, and download Urdu, Arabic, Hindi, English, and Roman Urdu fonts instantly.
            </p>

            {/* Glassmorphism Search Bar */}
            <div className="pt-2 max-w-xl mx-auto">
              <button
                type="button"
                onClick={onOpenSearch}
                className="w-full flex items-center gap-3 bg-white/85 dark:bg-neutral-900/80 backdrop-blur-xl border border-neutral-200/90 dark:border-neutral-700/80 hover:border-indigo-400 dark:hover:border-indigo-500 px-4 py-3.5 rounded-2xl shadow-lg shadow-indigo-950/5 dark:shadow-black/40 hover:shadow-xl hover:shadow-indigo-500/10 cursor-pointer transition-all duration-200 group"
              >
                <span className="w-8 h-8 rounded-xl bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-200">
                  <Search className="w-4 h-4" />
                </span>
                <span className="text-neutral-500 dark:text-neutral-400 text-xs sm:text-sm flex-1 text-left font-medium">
                  Search across 144 typefaces...
                </span>
                <kbd className="hidden sm:inline-flex items-center px-2.5 py-1 bg-neutral-100/90 dark:bg-neutral-800 text-neutral-500 dark:text-neutral-300 text-[11px] rounded-lg border border-neutral-200/90 dark:border-neutral-700 font-mono">
                  ⌘K
                </kbd>
              </button>
            </div>

            {/* Glassmorphic Category Filter Tabs */}
            <div className="pt-2 flex flex-col items-center gap-2">
              <div className="inline-flex flex-wrap items-center justify-center gap-1.5 p-1.5 rounded-2xl bg-white/75 dark:bg-neutral-900/75 backdrop-blur-md border border-neutral-200/80 dark:border-neutral-800 shadow-xs">
                <span className="text-[11px] text-neutral-500 dark:text-neutral-400 font-semibold px-2">
                  Scripts:
                </span>
                {[
                  { name: 'All', route: null },
                  { name: 'Urdu', route: 'urdu-fonts' },
                  { name: 'Arabic', route: 'arabic-fonts' },
                  { name: 'Hindi', route: 'hindi-fonts' },
                  { name: 'English', route: 'english-fonts' },
                  { name: 'Roman Urdu', route: 'roman-urdu-fonts' },
                ].map((item) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => {
                      setSelectedLanguage(item.name);
                      if (item.route) {
                        navigate(item.route);
                      }
                    }}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 ${
                      selectedLanguage === item.name
                        ? 'bg-neutral-900 text-white shadow-sm dark:bg-indigo-600 dark:text-white'
                        : 'text-neutral-700 hover:bg-neutral-100/90 hover:text-indigo-700 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:hover:text-indigo-300'
                    }`}
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Slim 1-Line Trust Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white/90 dark:bg-neutral-900/90 backdrop-blur-sm border border-neutral-200/90 dark:border-neutral-800 rounded-2xl py-3.5 px-4 sm:px-6 flex flex-wrap items-center justify-around gap-3 text-xs text-neutral-700 dark:text-neutral-200 shadow-2xs">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <span className="font-semibold">SIL Open Font License &amp; Free Use</span>
          </div>
          <div className="hidden sm:inline-block text-neutral-300 dark:text-neutral-700">•</div>
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <span className="font-semibold">Direct TTF / OTF Downloads</span>
          </div>
          <div className="hidden sm:inline-block text-neutral-300 dark:text-neutral-700">•</div>
          <div className="flex items-center gap-2">
            <Globe2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <span className="font-semibold">5 Script Families &amp; Zero Registration</span>
          </div>
        </div>
      </section>

      {/* Featured Fonts Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
        <div className="flex items-end justify-between border-b border-neutral-200/80 dark:border-neutral-800 pb-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 dark:text-white tracking-tight">
              Featured Typefaces
            </h2>
            <p className="text-neutral-500 dark:text-neutral-400 text-xs sm:text-sm mt-0.5">
              Hand-picked fonts ready for instant preview and download
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('fonts')}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-50/80 hover:bg-indigo-100 dark:bg-indigo-950/60 dark:hover:bg-indigo-900/70 text-xs font-bold text-indigo-700 dark:text-indigo-300 transition-colors cursor-pointer group whitespace-nowrap shrink-0"
          >
            <span>All Fonts</span>
            <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>

        {/* Font Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFonts.slice(0, 6).map((font) => (
            <FontCard
              key={font.id}
              font={font}
              isFavorite={favorites.includes(font.id)}
              onToggleFavorite={onToggleFavorite}
              onSelectFont={onSelectFont}
              onDownload={onDownload}
            />
          ))}
        </div>
      </section>

      {/* Compact Interactive Live Preview Studio */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <LivePreviewTool fonts={fonts} onSelectFont={onSelectFont} onDownload={onDownload} />
      </section>

      {/* SEO Helpful Content Section - Compact Bilingual */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SeoHelpfulContent />
      </section>
    </div>
  );
}
