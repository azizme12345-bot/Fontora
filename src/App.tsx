import { useState, useEffect } from 'react';
import { FONTS_DATA, Font } from './data/fonts';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { SearchModal } from './components/SearchModal';
import { HomeView } from './views/HomeView';
import { FontsView } from './views/FontsView';
import { CategoriesView } from './views/CategoriesView';
import { FavoritesView } from './views/FavoritesView';
import { FontDetailView } from './views/FontDetailView';
import { AboutView } from './views/AboutView';
import { PrivacyPolicyView } from './views/PrivacyPolicyView';
import { TermsView } from './views/TermsView';
import { ContactView } from './views/ContactView';
import { GuidesView } from './views/GuidesView';
import { GuideDetailView } from './views/GuideDetailView';
import { CompareView } from './views/CompareView';
import { NotFoundView } from './views/NotFoundView';
import { CookieBanner } from './components/CookieBanner';
import { BackToTop } from './components/BackToTop';
import { GlyphInspector } from './components/GlyphInspector';
import { TYPOGRAPHY_GUIDES, TypographyGuide, getGuideBySlug } from './data/guides';
import { downloadFontFile, getActualFontFamily, getActualFontFilename, isVerifiedExactFontMatch } from './utils/downloadFont';

// Map each unique fontFileUrl to its single canonical font page.
// Always prefer verified exact-match font records ahead of substitute/alias entries.
const PRIMARY_FONT_BY_URL = new Map<string, Font>();
[...FONTS_DATA]
  .sort((a, b) => {
    const aExact = isVerifiedExactFontMatch(a) ? 1 : 0;
    const bExact = isVerifiedExactFontMatch(b) ? 1 : 0;
    if (aExact !== bExact) return bExact - aExact;
    return b.popularity - a.popularity;
  })
  .forEach((f) => {
    if (!PRIMARY_FONT_BY_URL.has(f.fontFileUrl)) {
      PRIMARY_FONT_BY_URL.set(f.fontFileUrl, f);
    }
  });

function parseRouteFromUrl(): {
  route: string;
  font: Font | null;
  guide: TypographyGuide | null;
  params?: { language?: string; category?: string };
} {
  if (typeof window === 'undefined' || !window.location) {
    return { route: 'home', font: null, guide: null };
  }
  const path = window.location.pathname.replace(/\/+$/, '') || '/';

  if (path === '' || path === '/' || path === '/home') {
    return { route: 'home', font: null, guide: null };
  }
  if (path === '/fonts') {
    return { route: 'fonts', font: null, guide: null };
  }
  if (path === '/categories') {
    return { route: 'categories', font: null, guide: null };
  }
  if (path === '/compare') {
    return { route: 'compare', font: null, guide: null };
  }
  if (path === '/popular-fonts') {
    return { route: 'popular-fonts', font: null, guide: null };
  }
  if (path === '/urdu-fonts') {
    return { route: 'urdu-fonts', font: null, guide: null, params: { language: 'Urdu' } };
  }
  if (path === '/arabic-fonts') {
    return { route: 'arabic-fonts', font: null, guide: null, params: { language: 'Arabic' } };
  }
  if (path === '/hindi-fonts') {
    return { route: 'hindi-fonts', font: null, guide: null, params: { language: 'Hindi' } };
  }
  if (path === '/english-fonts') {
    return { route: 'english-fonts', font: null, guide: null, params: { language: 'English' } };
  }
  if (path === '/roman-urdu-fonts') {
    return { route: 'roman-urdu-fonts', font: null, guide: null, params: { language: 'Roman Urdu' } };
  }
  if (path === '/guides') {
    return { route: 'guides', font: null, guide: null };
  }
  if (path.startsWith('/guides/')) {
    const slug = path.replace('/guides/', '');
    const foundGuide = getGuideBySlug(slug);
    if (foundGuide) {
      return { route: 'guide-detail', font: null, guide: foundGuide };
    }
    return { route: 'not-found', font: null, guide: null };
  }
  if (path === '/about' || path === '/about-us') {
    return { route: 'about', font: null, guide: null };
  }
  if (path === '/privacy-policy') {
    return { route: 'privacy-policy', font: null, guide: null };
  }
  if (path === '/terms' || path === '/terms-of-service') {
    return { route: 'terms', font: null, guide: null };
  }
  if (path === '/contact' || path === '/contact-us') {
    return { route: 'contact', font: null, guide: null };
  }
  if (path === '/favorites') {
    return { route: 'favorites', font: null, guide: null };
  }
  if (path.startsWith('/fonts/')) {
    const slug = path.replace('/fonts/', '');
    const found = FONTS_DATA.find((f) => f.slug === slug || f.id === slug);
    if (found) {
      return { route: 'font-detail', font: found, guide: null };
    }
    return { route: 'not-found', font: null, guide: null };
  }
  return { route: 'not-found', font: null, guide: null };
}

function updateMetadata(route: string, font: Font | null, guide: TypographyGuide | null) {
  if (typeof document === 'undefined') return;
  const baseUrl = 'https://fontora-ten.vercel.app';
  let title = 'Fontora - Multilingual Font Platform & Typography Preview';
  let desc = 'Discover, preview, and download stunning Urdu, Arabic, Hindi, English, and Roman Urdu fonts with live typography customization.';
  let canonical = baseUrl + '/';
  let robots = 'index, follow';

  if (route === 'font-detail' && font) {
    const primaryFont = PRIMARY_FONT_BY_URL.get(font.fontFileUrl) || font;
    const isExactMatch = isVerifiedExactFontMatch(font);
    const actualFamily = getActualFontFamily(font);
    const actualFilename = getActualFontFilename(font);
    title = isExactMatch
      ? `${font.name} - Free Download & Live Preview | Fontora`
      : `${font.name} (${actualFamily} Substitute) - Preview | Fontora`;
    desc = isExactMatch
      ? font.description
      : `${font.name} preview page. Serves the open-source substitute font ${actualFamily} (${actualFilename}, ${font.fileSize}) under the ${font.license}.`;
    canonical = `${baseUrl}/fonts/${primaryFont.slug}`;
    robots = primaryFont.slug === font.slug ? 'index, follow' : 'noindex, follow';
  } else if (route === 'guides') {
    title = 'Typography Guides & Multilingual Font Tutorials | Fontora';
    desc = 'Original guides on Urdu Nastaleeq vs. Naskh, Arabic calligraphy styles, Hindi Devanagari CSS, font licensing, and mobile installation.';
    canonical = `${baseUrl}/guides`;
  } else if (route === 'guide-detail' && guide) {
    title = `${guide.title} | Fontora`;
    desc = guide.metaDescription;
    canonical = `${baseUrl}/guides/${guide.slug}`;
  } else if (route === 'compare') {
    title = 'Side-by-Side Font Comparison Tool | Fontora';
    desc = 'Compare any two Urdu, Arabic, Hindi, or English typefaces simultaneously with synchronized custom text and sizing.';
    canonical = `${baseUrl}/compare`;
  } else if (route === 'fonts') {
    title = 'All Fonts Directory - Urdu, Arabic, Hindi & English | Fontora';
    desc = 'Browse 340+ open-source and community typefaces across Urdu, Arabic, Devanagari, and Latin scripts.';
    canonical = `${baseUrl}/fonts`;
  } else if (route === 'categories') {
    title = 'Font Categories - Nastaleeq, Naskh, Calligraphy & Display | Fontora';
    desc = 'Browse fonts categorized by artistic style: Nastaleeq, Naskh, Arabic Calligraphy, Serif, Sans-Serif, and Handwriting.';
    canonical = `${baseUrl}/categories`;
  } else if (route === 'popular-fonts') {
    title = 'Popular Fonts - Multilingual Typefaces | Fontora';
    desc = 'Explore popular Urdu Nastaleeq, Arabic, Hindi, and English fonts on Fontora.';
    canonical = `${baseUrl}/popular-fonts`;
  } else if (route === 'urdu-fonts') {
    title = 'Urdu Fonts - Nastaleeq, Naskh & Calligraphy Preview | Fontora';
    desc = 'Preview and download open-source Urdu Nastaleeq, Naskh, and calligraphy fonts including Gulzar, Noto Nastaliq Urdu, Noto Naskh Arabic, and Lateef.';
    canonical = `${baseUrl}/urdu-fonts`;
  } else if (route === 'arabic-fonts') {
    title = 'Arabic Fonts - Quranic, Calligraphy & Modern Sans | Fontora';
    desc = 'Explore open-source Arabic typefaces including Amiri, Cairo, Tajawal, Almarai, Reem Kufi, and Scheherazade New with live preview.';
    canonical = `${baseUrl}/arabic-fonts`;
  } else if (route === 'hindi-fonts') {
    title = 'Hindi Devanagari Fonts - Free Download & Live Preview | Fontora';
    desc = 'Discover open-source Devanagari and Hindi fonts including Noto Sans Devanagari and Poppins for websites, branding, and posters.';
    canonical = `${baseUrl}/hindi-fonts`;
  } else if (route === 'english-fonts') {
    title = 'English Fonts - Modern Serif, Sans-Serif & Display | Fontora';
    desc = 'Preview and download verified open-source English typefaces: Roboto, Inter, Open Sans, Lato, Montserrat, Merriweather, Lora, and Playfair Display.';
    canonical = `${baseUrl}/english-fonts`;
  } else if (route === 'roman-urdu-fonts') {
    title = 'Roman Urdu Fonts - Stylish Social Media Typography | Fontora';
    desc = 'Aesthetic, bold, and modern typography tailored for Roman Urdu quotes, Instagram reels, and YouTube thumbnails.';
    canonical = `${baseUrl}/roman-urdu-fonts`;
  } else if (route === 'about') {
    title = 'About Us - Fontora Multilingual Typography Platform';
    desc = 'Learn about Fontora, our interactive multilingual font tester, CSS tools, and open-source licensing standards.';
    canonical = `${baseUrl}/about`;
  } else if (route === 'privacy-policy') {
    title = 'Privacy Policy - Google AdSense & User Data | Fontora';
    desc = "Read Fontora's Privacy Policy covering local storage, log files, third-party CDNs, and Google AdSense cookie disclosures.";
    canonical = `${baseUrl}/privacy-policy`;
  } else if (route === 'terms') {
    title = 'Terms of Service | Fontora';
    desc = 'Read Fontora Terms of Service, including font licensing rules, acceptable use, advertising disclaimers, and copyright requests.';
    canonical = `${baseUrl}/terms`;
  } else if (route === 'contact') {
    title = 'Contact Us & Font Submissions | Fontora';
    desc = 'Get in touch with Fontora for font submissions, designer attribution updates, DMCA inquiries, or technical feedback.';
    canonical = `${baseUrl}/contact`;
  } else if (route === 'favorites') {
    title = 'My Saved Fonts - Fontora Collection';
    desc = 'View and test your saved collection of favorite Urdu, Arabic, and English typefaces.';
    canonical = `${baseUrl}/favorites`;
    robots = 'noindex, nofollow';
  } else if (route === 'not-found') {
    title = 'Page Not Found (404) | Fontora';
    desc = 'The requested page could not be found on Fontora.';
    canonical = `${baseUrl}/`;
    robots = 'noindex, nofollow';
  }

  document.title = title;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', desc);
  const metaRobots = document.querySelector('meta[name="robots"]');
  if (metaRobots) metaRobots.setAttribute('content', robots);
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute('content', title);
  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) ogDesc.setAttribute('content', desc);
  const ogUrl = document.querySelector('meta[property="og:url"]');
  if (ogUrl) ogUrl.setAttribute('content', canonical);
  const twitterTitle = document.querySelector('meta[name="twitter:title"]');
  if (twitterTitle) twitterTitle.setAttribute('content', title);
  const twitterDesc = document.querySelector('meta[name="twitter:description"]');
  if (twitterDesc) twitterDesc.setAttribute('content', desc);
  const canonicalTag = document.querySelector('link[rel="canonical"]');
  if (canonicalTag) canonicalTag.setAttribute('href', canonical);
}

interface AppProps {
  initialRoute?: string;
}

export default function App({ initialRoute }: AppProps) {
  const initial = parseRouteFromUrl();
  const [currentRoute, setCurrentRoute] = useState<string>(initialRoute || initial.route);
  const [routeParams, setRouteParams] = useState<{ language?: string; category?: string }>(initial.params || {});
  const [selectedFont, setSelectedFont] = useState<Font | null>(initial.font);
  const [selectedGuide, setSelectedGuide] = useState<TypographyGuide | null>(initial.guide);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Favorites state with localStorage persistence
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      if (typeof window === 'undefined') return ['jameel-noori-nastaleeq', 'amiri-arabic', 'poppins-sans'];
      const saved = localStorage.getItem('fontora_favorites');
      return saved ? JSON.parse(saved) : ['jameel-noori-nastaleeq', 'amiri-arabic', 'poppins-sans'];
    } catch {
      return [];
    }
  });

  // Dark / Black mode state with localStorage persistence (Dark theme is default on first visit)
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      if (typeof window === 'undefined') return true;
      const saved = localStorage.getItem('fontora_dark_mode');
      return saved !== null ? JSON.parse(saved) !== false : true;
    } catch {
      return true;
    }
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem('fontora_dark_mode', JSON.stringify(darkMode));
      if (darkMode) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    } catch (err) {
      console.error('Failed to save dark mode', err);
    }
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  // Handle URL changes & browser history back/forward
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handlePopState = () => {
      const parsed = parseRouteFromUrl();
      setCurrentRoute(parsed.route);
      setSelectedFont(parsed.font);
      setSelectedGuide(parsed.guide);
      setRouteParams(parsed.params || {});
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Update dynamic document title, description, and canonical URL
  useEffect(() => {
    updateMetadata(currentRoute, selectedFont, selectedGuide);
  }, [currentRoute, selectedFont, selectedGuide]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem('fontora_favorites', JSON.stringify(favorites));
    } catch (err) {
      console.error('Failed to save favorites', err);
    }
  }, [favorites]);

  // Keyboard shortcut for search (Cmd+K / Ctrl+K)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchModalOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const navigate = (route: string, params?: { language?: string; category?: string }) => {
    if (route.startsWith('guides/')) {
      const slug = route.replace('guides/', '');
      const foundGuide = getGuideBySlug(slug);
      if (foundGuide) {
        setSelectedFont(null);
        setSelectedGuide(foundGuide);
        setCurrentRoute('guide-detail');
        setRouteParams({});
        const path = `/guides/${foundGuide.slug}`;
        if (typeof window !== 'undefined' && window.location.pathname !== path) {
          window.history.pushState({}, '', path);
        }
        if (typeof window !== 'undefined') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        return;
      }
    }
    setCurrentRoute(route);
    setSelectedFont(null);
    setSelectedGuide(null);
    if (params) {
      setRouteParams(params);
    } else {
      setRouteParams({});
    }
    const path = route === 'home' ? '/' : `/${route}`;
    if (typeof window !== 'undefined' && window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectFont = (font: Font) => {
    setSelectedFont(font);
    setSelectedGuide(null);
    setCurrentRoute('font-detail');
    const path = `/fonts/${font.slug}`;
    if (typeof window !== 'undefined' && window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleToggleFavorite = (fontId: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setFavorites((prev) => {
      const isFav = prev.includes(fontId);
      const next = isFav ? prev.filter((id) => id !== fontId) : [...prev, fontId];
      showToast(isFav ? 'Removed from favorites' : 'Added to favorites successfully!');
      return next;
    });
  };

  const handleDownloadFont = (font: Font, e?: React.MouseEvent): Promise<boolean> => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    return downloadFontFile(font, showToast);
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  return (
    <div className={`min-h-screen flex flex-col font-sans selection:bg-[#6366F1] selection:text-white transition-colors ${
      darkMode ? 'bg-[#09090B] text-zinc-100 dark' : 'bg-white text-zinc-900'
    }`}>
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#18181B] dark:bg-[#18181B] text-white px-5 py-3 rounded-xl shadow-2xl flex items-center gap-3 text-sm font-semibold border border-zinc-700/80">
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header */}
      <Header
        currentRoute={currentRoute}
        navigate={navigate}
        favoritesCount={favorites.length}
        onOpenSearch={() => setIsSearchModalOpen(true)}
        darkMode={darkMode}
        onToggleDarkMode={toggleDarkMode}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {currentRoute === 'home' && (
          <HomeView
            fonts={FONTS_DATA}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onSelectFont={handleSelectFont}
            onDownload={handleDownloadFont}
            navigate={navigate}
            onOpenSearch={() => setIsSearchModalOpen(true)}
          />
        )}

        {currentRoute === 'fonts' && (
          <FontsView
            fonts={FONTS_DATA}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onSelectFont={handleSelectFont}
            onDownload={handleDownloadFont}
            initialLanguage={routeParams.language || 'All'}
            initialCategory={routeParams.category || 'All'}
            pageDetail="Browse all Urdu, Arabic, Hindi, English, and Roman Urdu fonts on Fontora in one place. Search by name or filter by script, then open any font to preview it with your own text. Each font page shows its license, designer, and file format, so you can check before you download the TTF or OTF file. Read the license before using a font in a commercial project."
          />
        )}

        {currentRoute === 'popular-fonts' && (
          <FontsView
            fonts={FONTS_DATA}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onSelectFont={handleSelectFont}
            onDownload={handleDownloadFont}
            popularOnly={true}
            pageTitle="Popular & Trending Fonts"
            pageSubtitle="Explore popular multilingual typefaces on Fontora."
            pageDetail="A selection of typefaces across Urdu, Arabic, Hindi, and English. If you are not sure which font to pick, begin here: open a few fonts and preview each one with the sentence you plan to use."
          />
        )}

        {currentRoute === 'urdu-fonts' && (
          <FontsView
            fonts={FONTS_DATA}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onSelectFont={handleSelectFont}
            onDownload={handleDownloadFont}
            initialLanguage="Urdu"
            pageTitle="Urdu Fonts Collection"
            pageSubtitle="Browse and download open-source Nastaleeq, Naskh, and Urdu calligraphic typefaces."
            pageDetail="Nastaleeq, Naskh, and calligraphy fonts for Urdu text. Nastaleeq fonts suit poetry, quotes, and headings, while Naskh fonts are better for longer reading text. Preview each font with a full Urdu sentence, because letter shapes and joins look different from one font to another."
          />
        )}

        {currentRoute === 'arabic-fonts' && (
          <FontsView
            fonts={FONTS_DATA}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onSelectFont={handleSelectFont}
            onDownload={handleDownloadFont}
            initialLanguage="Arabic"
            pageTitle="Arabic Fonts Directory"
            pageSubtitle="Discover Quranic, classic calligraphy, and modern Arabic display typefaces."
            pageDetail="Arabic fonts for Quranic text, classical calligraphy, and modern design, including display and sans-serif styles. They work well for posters, book covers, and websites. Test each font with your own Arabic text, because diacritics and joins can differ, and check the license before commercial use."
          />
        )}

        {currentRoute === 'hindi-fonts' && (
          <FontsView
            fonts={FONTS_DATA}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onSelectFont={handleSelectFont}
            onDownload={handleDownloadFont}
            initialLanguage="Hindi"
            pageTitle="Hindi & Devanagari Fonts"
            pageSubtitle="Classical and contemporary Devanagari typography for websites and print."
            pageDetail="Devanagari fonts for Hindi text in websites, print, posters, and branding. Conjuncts and matras look different in each font, so test with a full Hindi line before you choose. Classical fonts suit books and formal documents, while contemporary fonts suit headings and ads."
          />
        )}

        {currentRoute === 'english-fonts' && (
          <FontsView
            fonts={FONTS_DATA}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onSelectFont={handleSelectFont}
            onDownload={handleDownloadFont}
            initialLanguage="English"
            pageTitle="English Typefaces Library"
            pageSubtitle="High legibility Serif, Sans-Serif, Monospace, and Display typography."
            pageDetail="Serif, sans-serif, monospace, and display fonts for English text. Use a clean sans-serif for interface text, a serif for long reading, a monospace font for code, and a display font for headlines. Preview each font at the size you plan to use, because a font can look different at small sizes."
          />
        )}

        {currentRoute === 'roman-urdu-fonts' && (
          <FontsView
            fonts={FONTS_DATA}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onSelectFont={handleSelectFont}
            onDownload={handleDownloadFont}
            initialLanguage="Roman Urdu"
            pageTitle="Roman Urdu Typography"
            pageSubtitle="Punchy, stylish typefaces designed for modern social media posts and reels."
            pageDetail="Bold and stylish fonts for Roman Urdu quotes, Instagram posts, reels, and YouTube thumbnails. These fonts suit short lines that need to stand out. Check how the text looks on a phone screen, and test with your own words before you design the final post."
          />
        )}

        {currentRoute === 'categories' && (
          <CategoriesView fonts={FONTS_DATA} navigate={navigate} />
        )}

        {currentRoute === 'favorites' && (
          <FavoritesView
            fonts={FONTS_DATA}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onSelectFont={handleSelectFont}
            onDownload={handleDownloadFont}
            navigate={navigate}
          />
        )}

        {currentRoute === 'guides' && <GuidesView navigate={navigate} />}

        {currentRoute === 'guide-detail' && selectedGuide && (
          <GuideDetailView
            guide={selectedGuide}
            allFonts={FONTS_DATA}
            navigate={navigate}
            onSelectFont={handleSelectFont}
          />
        )}

        {currentRoute === 'compare' && (
          <CompareView
            fonts={FONTS_DATA}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onSelectFont={handleSelectFont}
            onDownload={handleDownloadFont}
            navigate={navigate}
          />
        )}

        {currentRoute === 'about' && <AboutView />}

        {currentRoute === 'privacy-policy' && <PrivacyPolicyView />}

        {currentRoute === 'terms' && <TermsView />}

        {currentRoute === 'contact' && <ContactView />}

        {currentRoute === 'font-detail' && selectedFont && (
          <FontDetailView
            font={selectedFont}
            allFonts={FONTS_DATA}
            isFavorite={favorites.includes(selectedFont.id)}
            onToggleFavorite={handleToggleFavorite}
            onSelectFont={handleSelectFont}
            onDownload={handleDownloadFont}
            navigate={navigate}
          />
        )}

        {currentRoute === 'not-found' && (
          <NotFoundView
            navigate={navigate}
            onOpenSearch={() => setIsSearchModalOpen(true)}
          />
        )}
      </main>

      {/* Footer */}
      <Footer navigate={navigate} />

      {/* Privacy Notice & Scroll Helper */}
      <CookieBanner navigate={navigate} />
      <BackToTop />

      {/* Search Modal */}
      <SearchModal
        isOpen={isSearchModalOpen}
        onClose={() => setIsSearchModalOpen(false)}
        fonts={FONTS_DATA}
        onSelectFont={handleSelectFont}
      />
    </div>
  );
}
