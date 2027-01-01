import { Font } from '../data/fonts';
import { FontSpecimenRow } from '../components/FontSpecimenRow';
import { Heart, ArrowRight } from 'lucide-react';

interface FavoritesViewProps {
  fonts: Font[];
  favorites: string[];
  onToggleFavorite: (fontId: string, e: React.MouseEvent) => void;
  onSelectFont: (font: Font) => void;
  onDownload: (font: Font, e: React.MouseEvent) => Promise<boolean> | void;
  navigate: (route: string) => void;
}

export function FavoritesView({
  fonts,
  favorites,
  onToggleFavorite,
  onSelectFont,
  onDownload,
  navigate,
}: FavoritesViewProps) {
  const favoriteFonts = fonts.filter((f) => favorites.includes(f.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 dark:border-[#27272A] pb-6">
        <div>
          <div className="flex items-center gap-2 text-[#4F46E5] dark:text-[#818CF8] font-semibold text-xs uppercase tracking-wider mb-1.5">
            <Heart className="w-4 h-4 fill-rose-500 text-rose-500" /> Saved Collections
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#18181B] dark:text-white tracking-tight tabular-nums">
            My Favorites ({favoriteFonts.length})
          </h1>
          <p className="text-slate-600 dark:text-zinc-300 text-sm mt-1.5">
            Access your bookmarked typefaces instantly. Saved locally in your browser session.
          </p>
          <p className="text-sm text-slate-600 dark:text-zinc-400 leading-relaxed max-w-3xl mt-3">
            Fonts you saved with the heart button. Your favorites are stored in your own browser, not on a server, so they stay on this device and are not shared with anyone. Clearing your browser data will remove them.
          </p>
        </div>

        {favoriteFonts.length > 0 && (
          <button
            type="button"
            onClick={() => navigate('fonts')}
            className="px-5 py-2.5 bg-[#4F46E5] hover:bg-[#4338CA] text-white text-xs font-semibold rounded-lg transition-colors flex items-center gap-1.5 self-start sm:self-auto shadow-2xs cursor-pointer"
          >
            <span>Explore More Fonts</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Editorial Specimen List or Empty State */}
      {favoriteFonts.length === 0 ? (
        <div className="border-b border-zinc-200 dark:border-zinc-800/90 py-20 text-center space-y-6">
          <div className="w-14 h-14 text-rose-500 flex items-center justify-center mx-auto">
            <Heart className="w-8 h-8" />
          </div>
          <div className="space-y-2 max-w-md mx-auto">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">No favorite fonts yet</h2>
            <p className="text-zinc-500 dark:text-zinc-400 text-sm">
              Click Save on any font while browsing to keep it here for quick comparison and downloading.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('fonts')}
            className="px-6 py-3 bg-[#4F46E5] hover:bg-[#4338CA] text-white font-semibold rounded-lg text-sm transition-colors inline-flex items-center gap-2 cursor-pointer"
          >
            <span>Browse Font Catalog</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div className="border-t border-zinc-200 dark:border-zinc-800/90">
          {favoriteFonts.map((font) => (
            <FontSpecimenRow
              key={font.id}
              font={font}
              isFavorite={true}
              onToggleFavorite={onToggleFavorite}
              onSelectFont={onSelectFont}
              onDownload={onDownload}
            />
          ))}
        </div>
      )}
    </div>
  );
}
