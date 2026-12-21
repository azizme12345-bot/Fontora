import { useState } from 'react';
import { Font } from '../data/fonts';
import { FontCard } from '../components/FontCard';
import { SeoHelpfulContent } from '../components/SeoHelpfulContent';
import { TYPOGRAPHY_GUIDES } from '../data/guides';
import { Search, ArrowRight, ShieldCheck, Zap, Globe2, Clock } from 'lucide-react';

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
  const filteredFonts =
    selectedLanguage === 'All'
      ? popularFonts
      : fonts.filter((f) => f.language === selectedLanguage);

  return (
    <div className="space-y-12 pb-16">
      {/* Clean Navy & Off-White Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200 dark:border-[#1B3552] bg-white dark:bg-[#0B1E33] transition-colors">
        <div className="absolute inset-0 bg-grid-pattern pointer-events-none opacity-60 dark:opacity-40" aria-hidden="true" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-14 sm:pt-20 sm:pb-16">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0070F3] dark:text-[#60A5FA]">
              Multilingual Typography Platform
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#0A2540] dark:text-white tracking-tight leading-[1.1] text-balance">
              Find the{' '}
              <span className="text-[#0070F3] dark:text-[#3B93FF]">Perfect Font</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-xl mx-auto leading-relaxed">
              Discover, preview, and download Urdu, Arabic, Hindi, English, and Roman Urdu fonts instantly.
            </p>

            {/* Search Bar */}
            <div className="pt-2 max-w-xl mx-auto">
              <button
                type="button"
                onClick={onOpenSearch}
                className="w-full flex items-center gap-3 bg-[#F7F9FC] dark:bg-[#061322] border border-slate-200 dark:border-[#1B3552] hover:border-[#0070F3] px-4 py-3.5 rounded-lg shadow-card hover:shadow-card-hover cursor-pointer transition-all duration-150 group"
              >
                <span className="w-8 h-8 rounded-lg bg-[#0070F3] text-white flex items-center justify-center shrink-0 group-hover:bg-[#005CC8] transition-colors">
                  <Search className="w-4 h-4" />
                </span>
                <span className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm flex-1 text-left font-medium">
                  Search across {fonts.length} typefaces...
                </span>
                <kbd className="hidden sm:inline-flex items-center px-2 py-0.5 bg-white dark:bg-[#0B1E33] text-slate-500 dark:text-slate-300 text-[11px] rounded-md border border-slate-200 dark:border-[#1B3552] font-mono">
                  ⌘K
                </kbd>
              </button>
            </div>

            {/* Category Filter Tabs */}
            <div className="pt-2 flex flex-col items-center gap-2">
              <div className="inline-flex flex-wrap items-center justify-center gap-1.5 p-1.5 rounded-lg bg-[#F7F9FC] dark:bg-[#061322] border border-slate-200 dark:border-[#1B3552]">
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
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                      selectedLanguage === item.name
                        ? 'bg-[#0070F3] text-white shadow-2xs'
                        : 'text-[#0A2540] hover:bg-white dark:text-slate-300 dark:hover:bg-[#0B1E33]'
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

      {/* Slim Feature Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="fontora-card py-4 px-5 sm:px-6 flex flex-wrap items-center justify-around gap-4 text-xs text-[#0A2540] dark:text-slate-200">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#0070F3] dark:text-[#60A5FA]" />
            <span className="font-semibold">SIL Open Font License &amp; Free Use</span>
          </div>
          <span className="hidden sm:inline-block text-slate-300 dark:text-slate-600" aria-hidden="true">·</span>
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-[#0070F3] dark:text-[#60A5FA]" />
            <span className="font-semibold">Direct TTF / OTF Downloads</span>
          </div>
          <span className="hidden sm:inline-block text-slate-300 dark:text-slate-600" aria-hidden="true">·</span>
          <div className="flex items-center gap-2">
            <Globe2 className="w-4 h-4 text-[#0070F3] dark:text-[#60A5FA]" />
            <span className="font-semibold">5 Script Families &amp; Zero Registration</span>
          </div>
        </div>
      </section>

      {/* Featured Fonts Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-end justify-between border-b border-slate-200 dark:border-[#1B3552] pb-4">
          <div>
            <h2 className="text-2xl font-bold text-[#0A2540] dark:text-white tracking-tight">
              Featured Typefaces
            </h2>
            <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm mt-1">
              Hand-picked fonts ready for instant preview and download
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('fonts')}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0070F3] hover:bg-[#005CC8] text-white text-xs font-semibold transition-colors cursor-pointer group whitespace-nowrap shrink-0 shadow-2xs"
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

      {/* Featured Typography Guides Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-end justify-between border-b border-slate-200 dark:border-[#1B3552] pb-4 gap-4">
          <div>
            <h2 className="text-2xl font-bold text-[#0A2540] dark:text-white tracking-tight">
              Typography Guides &amp; Tutorials
            </h2>
            <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm mt-1">
              Original articles on Urdu Nastaleeq, Arabic scripts, Devanagari shaping, CSS performance, and font licensing
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('guides')}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0A2540] hover:bg-[#103457] dark:bg-[#0070F3] dark:hover:bg-[#005CC8] text-white text-xs font-semibold transition-colors cursor-pointer group whitespace-nowrap shrink-0 shadow-2xs"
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
              className="fontora-card p-5 flex flex-col justify-between gap-4 hover:border-[#0070F3]/60 transition-all duration-150 group"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-semibold text-[#0070F3] dark:text-[#60A5FA]">
                    {guide.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                    <Clock className="w-3 h-3" />
                    {guide.readTime}
                  </span>
                </div>
                <h3 className="font-bold text-sm text-[#0A2540] dark:text-white leading-snug group-hover:text-[#0070F3] dark:group-hover:text-[#60A5FA] transition-colors">
                  {guide.shortTitle}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                  {guide.excerpt}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0070F3] dark:text-[#60A5FA] pt-2 border-t border-slate-100 dark:border-[#1B3552]">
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
