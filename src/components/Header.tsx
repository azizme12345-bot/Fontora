import { useState } from 'react';
import { Search, Heart, Menu, X, Flame, Sun, Moon } from 'lucide-react';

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

  const navLinkClass = (route: string) =>
    `relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-indigo-600 dark:hover:text-indigo-400 ${
      currentRoute === route
        ? 'text-indigo-600 dark:text-indigo-400 font-semibold after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-indigo-600 dark:after:bg-indigo-400'
        : 'text-neutral-600 dark:text-neutral-300'
    }`;

  const mobileLinkClass = (route: string) =>
    `block w-full text-left px-4 py-3 rounded-xl font-medium text-base transition-colors ${
      currentRoute === route
        ? 'bg-indigo-50 text-indigo-700 font-semibold dark:bg-indigo-950/70 dark:text-indigo-300'
        : 'text-neutral-700 hover:bg-neutral-100 dark:text-neutral-200 dark:hover:bg-neutral-800/80'
    }`;

  return (
    <header className="sticky top-0 z-50 bg-white/85 dark:bg-neutral-950/85 backdrop-blur-xl border-b border-neutral-200/80 dark:border-neutral-800/90 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNav('home');
          }}
          className="flex items-center gap-3 cursor-pointer group shrink-0"
          aria-label="Fontora Home"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-neutral-900 via-neutral-800 to-indigo-900 dark:from-indigo-500 dark:to-violet-600 text-white flex items-center justify-center font-black text-lg shadow-sm ring-1 ring-black/5 dark:ring-white/15 group-hover:from-indigo-600 group-hover:to-violet-600 transition-all duration-200">
            F
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-lg sm:text-xl tracking-tight text-neutral-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors whitespace-nowrap leading-none">
              Fontora
            </span>
            <span className="text-[11px] text-neutral-500 dark:text-neutral-400 hidden sm:block font-medium tracking-wide mt-0.5 whitespace-nowrap">
              Typography Platform
            </span>
          </div>
        </a>

        {/* Desktop Navigation with Crawlable Anchors for Core Pages */}
        <nav className="hidden md:flex items-center gap-6 font-medium text-sm" aria-label="Main Navigation">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleNav('home');
            }}
            className={navLinkClass('home')}
          >
            Home
          </a>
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
            href="/popular-fonts"
            onClick={(e) => {
              e.preventDefault();
              handleNav('popular-fonts');
            }}
            className={`${navLinkClass('popular-fonts')} flex items-center gap-1`}
          >
            <Flame className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400" />
            <span>Popular</span>
          </a>
          <a
            href="/about"
            onClick={(e) => {
              e.preventDefault();
              handleNav('about');
            }}
            className={navLinkClass('about')}
          >
            About
          </a>
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              handleNav('contact');
            }}
            className={navLinkClass('contact')}
          >
            Contact
          </a>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Dark Mode Toggle Button */}
          <button
            type="button"
            onClick={onToggleDarkMode}
            className="p-2.5 text-neutral-600 hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-white bg-neutral-100/90 hover:bg-neutral-200/80 dark:bg-neutral-900 dark:hover:bg-neutral-800 rounded-xl transition-colors border border-neutral-200/90 dark:border-neutral-700/80 cursor-pointer"
            title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-label="Toggle Dark Mode"
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-neutral-700" />}
          </button>

          <a
            href="/favorites"
            onClick={(e) => {
              e.preventDefault();
              handleNav('favorites');
            }}
            className={`hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-colors border whitespace-nowrap shrink-0 ${
              currentRoute === 'favorites'
                ? 'bg-rose-50 text-rose-600 border-rose-200 dark:bg-rose-950/70 dark:text-rose-300 dark:border-rose-800'
                : 'bg-white/80 hover:bg-neutral-50 text-neutral-700 border-neutral-200/90 dark:bg-neutral-900 dark:hover:bg-neutral-800 dark:text-neutral-200 dark:border-neutral-700/80'
            }`}
            title="My Saved Fonts"
          >
            <Heart className={`w-3.5 h-3.5 ${favoritesCount > 0 ? 'fill-rose-500 text-rose-500' : 'text-neutral-500 dark:text-neutral-400'}`} />
            <span>Saved</span>
            {favoritesCount > 0 && (
              <span className="ml-0.5 px-1.5 py-0.2 bg-rose-100 text-rose-700 dark:bg-rose-900/90 dark:text-rose-200 text-xs rounded-full font-bold tabular-nums">
                {favoritesCount}
              </span>
            )}
          </a>

          <button
            type="button"
            onClick={onOpenSearch}
            className="flex items-center gap-2 px-3.5 py-2 bg-neutral-100/90 hover:bg-neutral-200/80 text-neutral-600 dark:bg-neutral-900 dark:hover:bg-neutral-800 dark:text-neutral-300 rounded-xl text-sm font-medium transition-colors border border-neutral-200/90 dark:border-neutral-700/80 cursor-pointer whitespace-nowrap shrink-0"
            title="Search fonts (Cmd+K)"
          >
            <Search className="w-4 h-4 text-neutral-500 dark:text-neutral-400" />
            <span className="hidden sm:inline text-neutral-500 dark:text-neutral-400">Search fonts...</span>
            <kbd className="hidden lg:inline-block px-1.5 py-0.5 bg-white text-neutral-500 dark:bg-neutral-950 dark:text-neutral-400 text-[10px] rounded border border-neutral-300/80 dark:border-neutral-700 font-mono">
              ⌘K
            </kbd>
          </button>

          <a
            href="/favorites"
            onClick={(e) => {
              e.preventDefault();
              handleNav('favorites');
            }}
            className="sm:hidden relative p-2.5 text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-xl transition-colors"
            aria-label="Favorites"
          >
            <Heart className={`w-5 h-5 ${favoritesCount > 0 ? 'fill-rose-500 text-rose-500' : ''}`} />
            {favoritesCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-rose-500 text-white text-[10px] rounded-full flex items-center justify-center font-bold tabular-nums">
                {favoritesCount}
              </span>
            )}
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2.5 text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-xl transition-colors cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white/95 dark:bg-neutral-950/95 backdrop-blur-xl border-b border-neutral-200 dark:border-neutral-800 px-4 pt-2 pb-6 space-y-1.5 shadow-xl">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleNav('home');
            }}
            className={mobileLinkClass('home')}
          >
            Home
          </a>
          <a
            href="/fonts"
            onClick={(e) => {
              e.preventDefault();
              handleNav('fonts');
            }}
            className={mobileLinkClass('fonts')}
          >
            Browse All Fonts
          </a>
          <a
            href="/categories"
            onClick={(e) => {
              e.preventDefault();
              handleNav('categories');
            }}
            className={mobileLinkClass('categories')}
          >
            Font Categories
          </a>
          <a
            href="/popular-fonts"
            onClick={(e) => {
              e.preventDefault();
              handleNav('popular-fonts');
            }}
            className={mobileLinkClass('popular-fonts')}
          >
            Popular Fonts
          </a>
          <a
            href="/about"
            onClick={(e) => {
              e.preventDefault();
              handleNav('about');
            }}
            className={mobileLinkClass('about')}
          >
            About Us &amp; Licenses
          </a>
          <a
            href="/privacy-policy"
            onClick={(e) => {
              e.preventDefault();
              handleNav('privacy-policy');
            }}
            className={mobileLinkClass('privacy-policy')}
          >
            Privacy Policy
          </a>
          <a
            href="/terms"
            onClick={(e) => {
              e.preventDefault();
              handleNav('terms');
            }}
            className={mobileLinkClass('terms')}
          >
            Terms of Use
          </a>
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              handleNav('contact');
            }}
            className={mobileLinkClass('contact')}
          >
            Contact &amp; Support
          </a>
        </div>
      )}
    </header>
  );
}
