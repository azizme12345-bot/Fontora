import { useState, useMemo, useEffect } from 'react';
import { Font, LANGUAGES, CATEGORIES_BY_LANGUAGE } from '../data/fonts';
import { FontSpecimenRow } from '../components/FontSpecimenRow';
import { Search, SlidersHorizontal, ArrowUpDown, X } from 'lucide-react';

interface FontsViewProps {
  fonts: Font[];
  favorites: string[];
  onToggleFavorite: (fontId: string, e: React.MouseEvent) => void;
  onSelectFont: (font: Font) => void;
  onDownload: (font: Font, e: React.MouseEvent) => Promise<boolean> | void;
  initialLanguage?: string;
  initialCategory?: string;
  pageTitle?: string;
  pageSubtitle?: string;
  pageDetail?: string;
  popularOnly?: boolean;
}

const PAGE_SIZE = 24;

export function FontsView({
  fonts,
  favorites,
  onToggleFavorite,
  onSelectFont,
  onDownload,
  initialLanguage = 'All',
  initialCategory = 'All',
  pageTitle,
  pageSubtitle,
  pageDetail,
  popularOnly = false,
}: FontsViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState<string>(initialLanguage);
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [sortBy, setSortBy] = useState<'popularity' | 'name'>('popularity');
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);

  useEffect(() => {
    setSelectedLanguage(initialLanguage);
  }, [initialLanguage]);

  useEffect(() => {
    setSelectedCategory(initialCategory);
  }, [initialCategory]);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [selectedLanguage, selectedCategory, searchQuery, sortBy, popularOnly]);

  const categoriesForLang =
    selectedLanguage === 'All' ? [] : CATEGORIES_BY_LANGUAGE[selectedLanguage] || [];

  const baseFontList = useMemo(() => {
    if (popularOnly) {
      return fonts.filter((f) => f.isPopular || f.popularity >= 88);
    }
    return fonts;
  }, [fonts, popularOnly]);

  const filteredFonts = useMemo(() => {
    return baseFontList
      .filter((font) => {
        const matchesLang = selectedLanguage === 'All' || font.language === selectedLanguage;
        const matchesCat = selectedCategory === 'All' || font.category === selectedCategory;
        const matchesQuery =
          searchQuery.trim() === '' ||
          font.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          font.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          font.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase())) ||
          font.language.toLowerCase().includes(searchQuery.toLowerCase());

        return matchesLang && matchesCat && matchesQuery;
      })
      .sort((a, b) => {
        if (sortBy === 'name') return a.name.localeCompare(b.name);
        return b.popularity - a.popularity;
      });
  }, [baseFontList, selectedLanguage, selectedCategory, searchQuery, sortBy]);

  const handleLanguageChange = (lang: string) => {
    setSelectedLanguage(lang);
    setSelectedCategory('All');
  };

  const currentTitle =
    pageTitle ||
    (popularOnly
      ? 'Popular & Trending Fonts'
      : selectedLanguage !== 'All'
      ? `${selectedLanguage} Fonts Collection`
      : 'Explore All Fonts');

  const currentSubtitle =
    pageSubtitle ||
    (popularOnly
      ? 'Popular typefaces on Fontora.'
      : `Browse our collection of ${filteredFonts.length} professional multilingual typefaces.`);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      {/* Page Title */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 dark:border-[#27272A] pb-6">
        <div>
          <span className="text-xs font-semibold text-[#4F46E5] dark:text-[#818CF8] uppercase tracking-wider block">
            {popularOnly ? 'Featured Collection' : 'Font Directory'}
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#18181B] dark:text-white mt-1.5 tracking-tight">
            {currentTitle}
          </h1>
          <p className="text-slate-600 dark:text-zinc-300 text-sm mt-1.5">{currentSubtitle}</p>
          {pageDetail && (
            <p className="text-sm text-slate-600 dark:text-zinc-400 leading-relaxed max-w-3xl mt-3">
              {pageDetail}
            </p>
          )}
        </div>

        {/* Sort dropdown */}
        <div className="flex items-center gap-3 shrink-0">
          <span className="text-xs font-semibold text-slate-500 dark:text-zinc-400 flex items-center gap-1.5">
            <ArrowUpDown className="w-3.5 h-3.5" /> Sort by:
          </span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            aria-label="Sort fonts"
            className="bg-white dark:bg-[#121215] border border-slate-200 dark:border-[#27272A] rounded-lg px-3 py-2 text-xs font-semibold text-[#18181B] dark:text-zinc-100 focus:outline-hidden focus:ring-2 focus:ring-[#4F46E5] cursor-pointer shadow-2xs"
          >
            <option value="popularity">Most Popular</option>
            <option value="name">Alphabetical (A-Z)</option>
          </select>
        </div>
      </div>

      {/* Editorial Filter & Search Controls */}
      <div className="space-y-5 pb-6 border-b border-zinc-200 dark:border-zinc-800/90">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 dark:text-zinc-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search fonts by name, style, or keywords"
            placeholder="Search fonts by name, style, or keywords (e.g., Nastaleeq, Amiri, Sans)..."
            className="w-full bg-transparent border border-zinc-200 dark:border-zinc-800 rounded-lg pl-12 pr-10 py-3 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 text-sm font-medium focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-[#18181B] dark:hover:text-slate-200 rounded-lg cursor-pointer"
              aria-label="Clear search"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Language Tabs */}
        {!popularOnly && (
          <div className="space-y-2.5">
            <span className="text-xs font-semibold text-slate-500 dark:text-zinc-400 block">
              Filter by Language
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => handleLanguageChange('All')}
                className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer tabular-nums ${
                  selectedLanguage === 'All'
                    ? 'bg-[#4F46E5] text-white shadow-2xs'
                    : 'bg-[#FAFAFA] text-[#18181B] border border-slate-200 hover:bg-slate-100 dark:bg-[#18181B] dark:text-zinc-300 dark:border-[#27272A] dark:hover:bg-[#18181B]'
                }`}
              >
                All Languages ({fonts.length})
              </button>
              {LANGUAGES.map((lang) => {
                const count = fonts.filter((f) => f.language === lang).length;
                return (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => handleLanguageChange(lang)}
                    className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer tabular-nums ${
                      selectedLanguage === lang
                        ? 'bg-[#4F46E5] text-white shadow-2xs'
                        : 'bg-[#FAFAFA] text-[#18181B] border border-slate-200 hover:bg-slate-100 dark:bg-[#18181B] dark:text-zinc-300 dark:border-[#27272A] dark:hover:bg-[#18181B]'
                    }`}
                  >
                    {lang} ({count})
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Category Tabs */}
        {categoriesForLang.length > 0 && (
          <div className="space-y-2.5 pt-4 border-t border-slate-100 dark:border-[#27272A]">
            <span className="text-xs font-semibold text-slate-500 dark:text-zinc-400 block">
              {selectedLanguage} Categories
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedCategory('All')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  selectedCategory === 'All'
                    ? 'bg-[#18181B] text-white dark:bg-[#4F46E5]'
                    : 'bg-[#FAFAFA] text-slate-600 border border-slate-200 hover:bg-slate-100 dark:bg-[#18181B] dark:text-zinc-300 dark:border-[#27272A] dark:hover:bg-[#18181B]'
                }`}
              >
                All {selectedLanguage}
              </button>
              {categoriesForLang.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-[#4F46E5] text-white'
                      : 'bg-[#FAFAFA] text-slate-600 border border-slate-200 hover:bg-slate-100 dark:bg-[#18181B] dark:text-zinc-300 dark:border-[#27272A] dark:hover:bg-[#18181B]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Active filters status */}
      <div className="flex items-center justify-between text-xs text-slate-500 dark:text-zinc-400 font-medium px-1">
        <span className="tabular-nums">
          Showing{' '}
          <strong className="text-[#18181B] dark:text-white">
            {Math.min(visibleCount, filteredFonts.length)}
          </strong>{' '}
          of <strong className="text-[#18181B] dark:text-white">{filteredFonts.length}</strong> fonts
          {selectedLanguage !== 'All' && ` in ${selectedLanguage}`}
          {selectedCategory !== 'All' && ` (${selectedCategory})`}
        </span>
        {(selectedLanguage !== 'All' || selectedCategory !== 'All' || searchQuery) && (
          <button
            type="button"
            onClick={() => {
              setSelectedLanguage('All');
              setSelectedCategory('All');
              setSearchQuery('');
            }}
            className="text-[#4F46E5] dark:text-[#818CF8] hover:underline font-semibold cursor-pointer"
          >
            Clear all filters
          </button>
        )}
      </div>

      {/* Editorial Font Specimen Listing */}
      {filteredFonts.length > 0 ? (
        <div className="space-y-8">
          <div className="border-t border-zinc-200 dark:border-zinc-800/90">
            {filteredFonts.slice(0, visibleCount).map((font) => (
              <FontSpecimenRow
                key={font.id}
                font={font}
                isFavorite={favorites.includes(font.id)}
                onToggleFavorite={onToggleFavorite}
                onSelectFont={onSelectFont}
                onDownload={onDownload}
              />
            ))}
          </div>

          {visibleCount < filteredFonts.length && (
            <div className="flex flex-col items-center gap-3 pt-4">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                className="px-6 py-3 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Load More Fonts ({Math.min(PAGE_SIZE, filteredFonts.length - visibleCount)} more ·{' '}
                {filteredFonts.length - visibleCount} remaining)
              </button>
              <button
                type="button"
                onClick={() => setVisibleCount(filteredFonts.length)}
                className="text-xs font-semibold text-zinc-500 hover:text-indigo-500 dark:text-zinc-400 dark:hover:text-indigo-400 transition-colors cursor-pointer"
              >
                Show all {filteredFonts.length} fonts
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="border-y border-zinc-200 dark:border-zinc-800/90 py-16 text-center space-y-4">
          <div className="w-12 h-12 rounded-lg flex items-center justify-center mx-auto text-zinc-400 dark:text-zinc-500">
            <SlidersHorizontal className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">No fonts found</h3>
          <p className="text-zinc-500 dark:text-zinc-400 text-sm max-w-md mx-auto">
            We couldn't find any fonts matching your current search and filter criteria. Try clearing some filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedLanguage('All');
              setSelectedCategory('All');
              setSearchQuery('');
            }}
            className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:underline underline-offset-4 transition-colors cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}
