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

      {/* How to Organize Projects with Saved Favorites */}
      <section className="fontora-card p-6 sm:p-8 space-y-6">
        <div className="space-y-2 border-b border-slate-100 dark:border-[#27272A] pb-4">
          <h2 className="text-2xl font-bold text-[#18181B] dark:text-white tracking-tight">
            How Saved Favorites Help You Organize Design Projects
          </h2>
          <p className="text-sm text-slate-600 dark:text-zinc-300 leading-relaxed max-w-4xl">
            When exploring hundreds of Urdu, Arabic, Hindi, English, and Roman Urdu typefaces, downloading every promising font immediately quickly clutters your computer and slows down creative decisions. Using Favorites lets you curate a calm, focused shortlist directly in your browser before committing to final files.
          </p>
        </div>

        <div className="space-y-5 text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">
          <div className="space-y-1.5">
            <h3 className="text-base font-bold text-[#18181B] dark:text-white">
              Build a Clean Shortlist Before Downloading
            </h3>
            <p>
              As you browse language directories or category pages, click Save on any typeface that matches the mood of your project—whether you are designing a poetry book cover, a bilingual news portal, a wedding card, or a YouTube thumbnail series. Bookmarking candidates keeps your exploration organized without filling your downloads folder with unused font binaries. Once you finish browsing, return to this page to review all of your shortlisted styles in one consistent vertical view.
            </p>
          </div>

          <div className="space-y-1.5">
            <h3 className="text-base font-bold text-[#18181B] dark:text-white">
              Compare Mood, Weight &amp; Script Harmony
            </h3>
            <p>
              Seeing your saved favorites stacked directly below each other makes it easy to spot visual differences that disappear when jumping between separate tabs. Check which Urdu Nastaleeq or Arabic Naskh face maintains the cleanest baseline, confirm whether Hindi vowel marks remain clear, and see how candidate English headings balance beside regional scripts. From any saved row, you can copy sample text, grab the ready-to-use CSS rule, open the detailed font page to inspect licensing and file notes, or download only the final winners.
            </p>
          </div>

          <div className="space-y-1.5">
            <h3 className="text-base font-bold text-[#18181B] dark:text-white">
              Keep Multi-Project Workflows Tidy &amp; Repeatable
            </h3>
            <p>
              Designers and social media managers often juggle several brand identities at once. After selecting the final pair of fonts for a client or campaign, remove older trial bookmarks so your Favorites page stays focused on active work. Pairing your shortlist with a simple project checklist—listing the chosen font names, served filenames, weights, and CSS snippets—makes future revisions faster and helps teammates install the exact same typeface files without guesswork.
            </p>
          </div>

          <div className="space-y-1.5">
            <h3 className="text-base font-bold text-[#18181B] dark:text-white">
              Private Local Storage &amp; Quick Backup Tips
            </h3>
            <p>
              Fontora requires no account, login, or cloud profile to save favorites. Every bookmark is stored privately inside your current browser&apos;s{' '}
              <code className="font-mono text-xs bg-[#FAFAFA] dark:bg-[#18181B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-[#27272A]">
                localStorage
              </code>{' '}
              on this device and is never uploaded to a Fontora server. Because local storage stays tied to a single browser, switching devices, opening an incognito window, or clearing site data will reset your list. Whenever you finish a shortlist for an important client project, download your chosen font files along with their original upstream license notices and keep a quick copy of the font links inside your project folder.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
