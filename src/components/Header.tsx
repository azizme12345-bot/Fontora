import { useState } from 'react';
import { Search, Heart, Menu, X, Sun, Moon } from 'lucide-react';

interface HeaderProps {
  currentRoute: string;
  navigate: (route: string, params?: any) => void;
  favoritesCount: number;
  onOpenSearch: () => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
}

export function Header({
  currentRoute,
  navigate,
  favoritesCount,
  onOpenSearch,
  darkMode,
  onToggleDarkMode,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (route: string) => {
    navigate(route);
    setMobileMenuOpen(false);
  };

  const navLinkClass = (route: string) => {
    const isActive =
      currentRoute === route ||
      (route === 'guides' && currentRoute === 'guide-detail') ||
      (route === 'fonts' &&
        (currentRoute === 'font-detail' ||
          currentRoute === 'popular-fonts' ||
          currentRoute === 'urdu-fonts' ||
          currentRoute === 'arabic-fonts' ||
          currentRoute === 'hindi-fonts' ||
          currentRoute === 'english-fonts' ||
          currentRoute === 'roman-urdu-fonts'));
    return `relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 ${
      isActive
        ? 'text-zinc-900 dark:text-zinc-100 font-semibold after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:rounded-full after:bg-indigo-500'
        : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
    }`;
  };

  const mobileLinkClass = (route: string) => {
    const isActive =
      currentRoute === route || (route === 'guides' && currentRoute === 'guide-detail');
    return `block w-full text-left px-4 py-2.5 rounded-lg font-medium text-sm transition-colors ${
      isActive
        ? 'bg-indigo-600 text-white font-semibold'
        : 'text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800/80'
    }`;
  };

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-[#FAFAFA]/85 dark:bg-[#09090B]/82 text-zinc-900 dark:text-zinc-100 border-b border-zinc-200/90 dark:border-zinc-800/90 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Wordmark (text-only) */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNav('home');
          }}
          className="flex items-center cursor-pointer shrink-0"
          aria-label="Fontora Home"
        >
          <span className="font-extrabold text-xl tracking-tight text-zinc-900 dark:text-zinc-100 whitespace-nowrap">
            Fontora
          </span>
        </a>

        {/* Clean Streamlined Desktop Navigation */}
        <nav
          className="hidden md:flex items-center gap-7 font-medium text-sm"
          aria-label="Main Navigation"
        >
          <a
            href="/fonts"
            onClick={(e) => {
              e.preventDefault();
              handleNav('fonts');
            }}
            className={navLinkClass('fonts')}
          >
            Fonts
          </a>
          <a
            href="/categories"
            onClick={(e) => {
              e.preventDefault();
              handleNav('categories');
            }}
            className={navLinkClass('categories')}
          >
            Categories
          </a>
          <a
            href="/compare"
            onClick={(e) => {
              e.preventDefault();
              handleNav('compare');
            }}
            className={navLinkClass('compare')}
          >
            Compare
          </a>
          <a
            href="/guides"
            onClick={(e) => {
              e.preventDefault();
              handleNav('guides');
            }}
            className={navLinkClass('guides')}
          >
            Guides
          </a>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            className="flex items-center gap-2 px-3 py-2 bg-zinc-100 hover:bg-zinc-200/80 text-zinc-700 border border-zinc-200 dark:bg-zinc-900 dark:hover:bg-zinc-800 dark:text-zinc-200 dark:border-zinc-800 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
            title="Search fonts (Cmd+K)"
            aria-label="Search fonts"
          >
            <Search className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden lg:inline-flex items-center px-1.5 py-0.5 bg-white dark:bg-zinc-950 text-zinc-500 dark:text-zinc-400 text-[10px] rounded border border-zinc-200 dark:border-zinc-700 font-mono">
              ⌘K
            </kbd>
          </button>

          <a
            href="/favorites"
            onClick={(e) => {
              e.preventDefault();
              handleNav('favorites');
            }}
            className={`hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-colors border whitespace-nowrap shrink-0 ${
              currentRoute === 'favorites'
                ? 'bg-zinc-900 text-white border-zinc-900 dark:bg-zinc-100 dark:text-zinc-900 dark:border-zinc-100'
                : 'bg-zinc-100 hover:bg-zinc-200/80 text-zinc-700 border-zinc-200 dark:bg-zinc-900 dark:hover:bg-zinc-800 dark:text-zinc-200 dark:border-zinc-800'
            }`}
            title="My Saved Fonts"
          >
            <Heart
              className={`w-3.5 h-3.5 ${
                favoritesCount > 0 ? 'fill-rose-500 text-rose-500' : ''
              }`}
            />
            <span>Saved</span>
            {favoritesCount > 0 && (
              <span className="text-[11px] font-bold tabular-nums opacity-85">
                {favoritesCount}
              </span>
            )}
          </a>

          <button
            type="button"
            onClick={onToggleDarkMode}
            className="flex items-center gap-1.5 px-3 py-2 text-zinc-700 hover:text-zinc-900 bg-zinc-100 hover:bg-zinc-200/80 border border-zinc-200 dark:text-zinc-200 dark:hover:text-white dark:bg-zinc-900 dark:hover:bg-zinc-800 dark:border-zinc-800 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
            title={darkMode ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
            aria-label={darkMode ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
          >
            {darkMode ? (
              <>
                <Sun className="w-3.5 h-3.5 text-amber-400" />
                <span className="hidden sm:inline">Light</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-zinc-700" />
                <span className="hidden sm:inline">Dark</span>
              </>
            )}
          </button>

          <a
            href="/favorites"
            onClick={(e) => {
              e.preventDefault();
              handleNav('favorites');
            }}
            className="sm:hidden p-2 text-zinc-700 hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-zinc-800 rounded-xl transition-colors"
            aria-label="Favorites"
          >
            <Heart
              className={`w-5 h-5 ${
                favoritesCount > 0 ? 'fill-rose-500 text-rose-500' : ''
              }`}
            />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-zinc-700 hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-zinc-800 rounded-xl transition-colors cursor-pointer"
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white dark:bg-[#121215] border-t border-zinc-200 dark:border-zinc-800 px-4 pt-3 pb-6 space-y-1 shadow-2xl">
          <a href="/" onClick={(e) => { e.preventDefault(); handleNav('home'); }} className={mobileLinkClass('home')}>
            Home
          </a>
          <a href="/fonts" onClick={(e) => { e.preventDefault(); handleNav('fonts'); }} className={mobileLinkClass('fonts')}>
            All Fonts
          </a>
          <a href="/categories" onClick={(e) => { e.preventDefault(); handleNav('categories'); }} className={mobileLinkClass('categories')}>
            Categories
          </a>
          <a href="/popular-fonts" onClick={(e) => { e.preventDefault(); handleNav('popular-fonts'); }} className={mobileLinkClass('popular-fonts')}>
            Popular Fonts
          </a>
          <a href="/compare" onClick={(e) => { e.preventDefault(); handleNav('compare'); }} className={mobileLinkClass('compare')}>
            Compare Fonts
          </a>
          <a href="/guides" onClick={(e) => { e.preventDefault(); handleNav('guides'); }} className={mobileLinkClass('guides')}>
            Typography Guides
          </a>
          <div className="my-2 border-t border-zinc-200 dark:border-zinc-800" />
          <a href="/about" onClick={(e) => { e.preventDefault(); handleNav('about'); }} className={mobileLinkClass('about')}>
            About Us
          </a>
          <a href="/contact" onClick={(e) => { e.preventDefault(); handleNav('contact'); }} className={mobileLinkClass('contact')}>
            Contact Us
          </a>
          <a href="/privacy-policy" onClick={(e) => { e.preventDefault(); handleNav('privacy-policy'); }} className={mobileLinkClass('privacy-policy')}>
            Privacy Policy
          </a>
          <a href="/terms" onClick={(e) => { e.preventDefault(); handleNav('terms'); }} className={mobileLinkClass('terms')}>
            Terms of Service
          </a>
        </div>
      )}
    </header>
  );
}
