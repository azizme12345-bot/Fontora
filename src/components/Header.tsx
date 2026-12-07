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

  const navLinkClass = (route: string) =>
    `relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-white ${
      currentRoute === route
        ? 'text-white font-semibold after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:rounded-full after:bg-[#0070F3]'
        : 'text-slate-300'
    }`;

  const mobileLinkClass = (route: string) =>
    `block w-full text-left px-4 py-3 rounded-lg font-medium text-sm transition-colors ${
      currentRoute === route
        ? 'bg-[#0070F3] text-white font-semibold'
        : 'text-slate-200 hover:bg-white/10'
    }`;

  return (
    <header className="sticky top-0 z-50 bg-[#0A2540] dark:bg-[#061322] text-white border-b border-white/10 shadow-sm transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3 sm:gap-6">
        {/* Brand Logo & Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNav('home');
          }}
          className="flex items-center gap-2.5 cursor-pointer group shrink-0 min-w-0"
          aria-label="Fontora Home"
        >
          <img
            src="/logo.png"
            alt="Fontora Logo"
            className="h-10 w-auto max-w-full rounded-lg object-contain bg-white/95 p-0.5 shadow-xs transition-transform duration-150 group-hover:scale-[1.03]"
            referrerPolicy="no-referrer"
          />
          <span className="font-bold text-lg sm:text-xl tracking-tight text-white whitespace-nowrap">
            Fontora
          </span>
        </a>

        {/* Primary Single-Line Navigation */}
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
            className={navLinkClass('popular-fonts')}
          >
            Popular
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
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleDarkMode}
            className="p-2 text-slate-200 hover:text-white bg-white/10 hover:bg-white/15 rounded-lg transition-colors border border-white/10 cursor-pointer"
            title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-label="Toggle Dark Mode"
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4 text-slate-200" />}
          </button>

          <a
            href="/favorites"
            onClick={(e) => {
              e.preventDefault();
              handleNav('favorites');
            }}
            className={`hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors border whitespace-nowrap shrink-0 ${
              currentRoute === 'favorites'
                ? 'bg-white text-[#0A2540] border-white'
                : 'bg-white/10 hover:bg-white/15 text-slate-100 border-white/15'
            }`}
            title="My Saved Fonts"
          >
            <Heart className={`w-3.5 h-3.5 ${favoritesCount > 0 ? 'fill-rose-400 text-rose-400' : 'text-slate-300'}`} />
            <span>Saved</span>
            {favoritesCount > 0 && (
              <span className="ml-0.5 text-xs font-bold tabular-nums opacity-90">
                ({favoritesCount})
              </span>
            )}
          </a>

          <button
            type="button"
            onClick={onOpenSearch}
            className="flex items-center gap-2 px-3.5 py-2 bg-[#0070F3] hover:bg-[#005CC8] text-white rounded-lg text-xs sm:text-sm font-semibold transition-colors shadow-xs cursor-pointer whitespace-nowrap shrink-0"
            title="Search fonts (Cmd+K)"
          >
            <Search className="w-4 h-4" />
            <span className="hidden sm:inline">Search Fonts</span>
          </button>

          <a
            href="/favorites"
            onClick={(e) => {
              e.preventDefault();
              handleNav('favorites');
            }}
            className="sm:hidden relative p-2 text-slate-200 hover:bg-white/10 rounded-lg transition-colors"
            aria-label="Favorites"
          >
            <Heart className={`w-5 h-5 ${favoritesCount > 0 ? 'fill-rose-400 text-rose-400' : ''}`} />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-slate-200 hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0A2540] dark:bg-[#061322] border-t border-white/10 px-4 pt-3 pb-6 space-y-1 shadow-xl">
          <a href="/" onClick={(e) => { e.preventDefault(); handleNav('home'); }} className={mobileLinkClass('home')}>
            Home
          </a>
          <a href="/fonts" onClick={(e) => { e.preventDefault(); handleNav('fonts'); }} className={mobileLinkClass('fonts')}>
            Browse All Fonts
          </a>
          <a href="/categories" onClick={(e) => { e.preventDefault(); handleNav('categories'); }} className={mobileLinkClass('categories')}>
            Font Categories
          </a>
          <a href="/popular-fonts" onClick={(e) => { e.preventDefault(); handleNav('popular-fonts'); }} className={mobileLinkClass('popular-fonts')}>
            Popular Fonts
          </a>
          <a href="/about" onClick={(e) => { e.preventDefault(); handleNav('about'); }} className={mobileLinkClass('about')}>
            About &amp; Licenses
          </a>
          <a href="/privacy-policy" onClick={(e) => { e.preventDefault(); handleNav('privacy-policy'); }} className={mobileLinkClass('privacy-policy')}>
            Privacy Policy
          </a>
          <a href="/terms" onClick={(e) => { e.preventDefault(); handleNav('terms'); }} className={mobileLinkClass('terms')}>
            Terms of Use
          </a>
          <a href="/contact" onClick={(e) => { e.preventDefault(); handleNav('contact'); }} className={mobileLinkClass('contact')}>
            Contact &amp; Support
          </a>
        </div>
      )}
    </header>
  );
}
