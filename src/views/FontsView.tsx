import { useState, useMemo, useEffect } from 'react';
import { Font, LANGUAGES, CATEGORIES_BY_LANGUAGE } from '../data/fonts';
import { FontCard } from '../components/FontCard';
import { Search, SlidersHorizontal, ArrowUpDown, X } from 'lucide-react';

interface FontsViewProps {
  fonts: Font[];
  favorites: string[];
  onToggleFavorite: (fontId: string, e: React.MouseEvent) => void;
  onSelectFont: (font: Font) => void;
  onDownload: (font: Font, e: React.MouseEvent) => void;
  initialLanguage?: string;
  initialCategory?: string;
  pageTitle?: string;
  pageSubtitle?: string;
  pageDetail?: string;
  popularOnly?: boolean;
}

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

  useEffect(() => {
    setSelectedLanguage(initialLanguage);
  }, [initialLanguage]);

  useEffect(() => {
    setSelectedCategory(initialCategory);
  }, [initialCategory]);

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
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 dark:border-[#1B3552] pb-6">
        <div>
          <span className="text-xs font-semibold text-[#0070F3] dark:text-[#60A5FA] uppercase tracking-wider block">
            {popularOnly ? 'Featured Collection' : 'Font Directory'}
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0A2540] dark:text-white mt-1.5 tracking-tight">
            {currentTitle}
          </h1>
          <p className="text-slate-600 dark:text-slate-300 text-sm mt-1.5">{currentSubtitle}</p>
          {pageDetail && (
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-3xl mt-3">
              {pageDetail}
            </p>
          )}
        </div>

        {/* Sort dropdown */}
        <div className="flex items-center gap-3 shrink-0">
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
            <ArrowUpDown className="w-3.5 h-3.5" /> Sort by:
          </span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="bg-white dark:bg-[#0B1E33] border border-slate-200 dark:border-[#1B3552] rounded-lg px-3 py-2 text-xs font-semibold text-[#0A2540] dark:text-slate-100 focus:outline-hidden focus:ring-2 focus:ring-[#0070F3] cursor-pointer shadow-2xs"
          >
            <option value="popularity">Most Popular</option>
            <option value="name">Alphabetical (A-Z)</option>
          </select>
        </div>
      </div>

      {/* Filter and Search Card */}
      <div className="fontora-card p-6 space-y-6">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 dark:text-slate-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search fonts by name, style, or keywords (e.g., Nastaleeq, Amiri, Sans)..."
            className="w-full bg-[#F7F9FC] dark:bg-[#061322] border border-slate-200 dark:border-[#1B3552] rounded-lg pl-12 pr-10 py-3 text-[#0A2540] dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 text-sm font-medium focus:outline-hidden focus:ring-2 focus:ring-[#0070F3]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-[#0A2540] dark:hover:text-slate-200 rounded-lg cursor-pointer"
              aria-label="Clear search"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Language Tabs */}
        {!popularOnly && (
          <div className="space-y-2.5">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 block">
              Filter by Language
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => handleLanguageChange('All')}
                className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer tabular-nums ${
                  selectedLanguage === 'All'
                    ? 'bg-[#0070F3] text-white shadow-2xs'
                    : 'bg-[#F7F9FC] text-[#0A2540] border border-slate-200 hover:bg-slate-100 dark:bg-[#08192B] dark:text-slate-300 dark:border-[#1B3552] dark:hover:bg-[#102A45]'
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
                        ? 'bg-[#0070F3] text-white shadow-2xs'
                        : 'bg-[#F7F9FC] text-[#0A2540] border border-slate-200 hover:bg-slate-100 dark:bg-[#08192B] dark:text-slate-300 dark:border-[#1B3552] dark:hover:bg-[#102A45]'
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
          <div className="space-y-2.5 pt-4 border-t border-slate-100 dark:border-[#1B3552]">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 block">
              {selectedLanguage} Categories
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedCategory('All')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  selectedCategory === 'All'
                    ? 'bg-[#0A2540] text-white dark:bg-[#0070F3]'
                    : 'bg-[#F7F9FC] text-slate-600 border border-slate-200 hover:bg-slate-100 dark:bg-[#08192B] dark:text-slate-300 dark:border-[#1B3552] dark:hover:bg-[#102A45]'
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
                      ? 'bg-[#0070F3] text-white'
                      : 'bg-[#F7F9FC] text-slate-600 border border-slate-200 hover:bg-slate-100 dark:bg-[#08192B] dark:text-slate-300 dark:border-[#1B3552] dark:hover:bg-[#102A45]'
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
      <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-medium px-1">
        <span className="tabular-nums">
          Showing <strong className="text-[#0A2540] dark:text-white">{filteredFonts.length}</strong> fonts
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
            className="text-[#0070F3] dark:text-[#60A5FA] hover:underline font-semibold cursor-pointer"
          >
            Clear all filters
          </button>
        )}
      </div>

      {/* Font Cards Grid */}
      {filteredFonts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFonts.map((font) => (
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
      ) : (
        <div className="fontora-card p-12 text-center space-y-4">
          <div className="w-12 h-12 bg-[#F7F9FC] dark:bg-[#08192B] rounded-lg flex items-center justify-center mx-auto text-slate-400 dark:text-slate-500">
            <SlidersHorizontal className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-[#0A2540] dark:text-slate-100">No fonts found</h3>
          <p className="text-slate-500 dark:text-slate-400 text-sm max-w-md mx-auto">
            We couldn't find any fonts matching your current search and filter criteria. Try clearing some filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedLanguage('All');
              setSelectedCategory('All');
              setSearchQuery('');
            }}
            className="px-4 py-2 bg-[#0070F3] text-white rounded-lg text-xs font-semibold hover:bg-[#005CC8] transition-colors cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}
