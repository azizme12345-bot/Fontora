import { LANGUAGES, CATEGORIES_BY_LANGUAGE, Font } from '../data/fonts';
import { ArrowRight } from 'lucide-react';

interface CategoriesViewProps {
  fonts: Font[];
  navigate: (route: string, params?: any) => void;
}

export function CategoriesView({ fonts, navigate }: CategoriesViewProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Header */}
      <div className="border-b border-slate-200 dark:border-[#27272A] pb-6">
        <span className="text-xs font-semibold text-[#4F46E5] dark:text-[#818CF8] uppercase tracking-wider">Taxonomy</span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#18181B] dark:text-white mt-1.5 tracking-tight">
          Font Categories &amp; Languages
        </h1>
        <p className="text-slate-600 dark:text-zinc-300 text-sm mt-1.5">
          Explore our structured library categorized by linguistic scripts and aesthetic design styles.
        </p>
        <p className="text-sm text-slate-600 dark:text-zinc-400 leading-relaxed max-w-3xl mt-3">
          Fonts grouped by style, such as Nastaleeq, Naskh, Calligraphy, Serif, Sans-Serif, and Handwriting. Choose the style you need first, then pick a font inside that group. This makes it easier to compare fonts that serve the same purpose.
        </p>
      </div>

      {/* Language sections */}
      <div className="space-y-8">
        {LANGUAGES.map((lang) => {
          const categories = CATEGORIES_BY_LANGUAGE[lang] || [];
          const langFonts = fonts.filter((f) => f.language === lang);

          return (
            <div key={lang} className="fontora-card p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-100 dark:border-[#27272A]">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-lg bg-[#18181B] dark:bg-[#4F46E5] text-white flex items-center justify-center font-bold text-lg shadow-xs">
                    {lang[0]}
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-[#18181B] dark:text-white">{lang} Fonts</h2>
                    <p className="text-xs text-slate-500 dark:text-zinc-400 tabular-nums">{langFonts.length} typefaces available in directory</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => navigate('fonts', { language: lang })}
                  className="px-5 py-2.5 bg-[#4F46E5] hover:bg-[#4338CA] text-white text-xs font-semibold rounded-lg transition-colors flex items-center gap-1.5 self-start sm:self-auto shadow-2xs cursor-pointer"
                >
                  <span>Browse All {lang}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Category cards grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {categories.map((cat) => {
                  const catCount = langFonts.filter((f) => f.category === cat).length;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => navigate('fonts', { language: lang, category: cat })}
                      className="text-left group bg-[#FAFAFA] dark:bg-[#18181B] hover:bg-white dark:hover:bg-[#18181B] p-5 rounded-lg border border-slate-200 dark:border-[#27272A] hover:border-[#4F46E5]/60 cursor-pointer transition-all duration-150 hover:-translate-y-0.5 flex flex-col justify-between shadow-2xs"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-[11px] font-semibold text-[#4F46E5] dark:text-[#818CF8]">
                            {lang} Style
                          </span>
                          <span className="text-[11px] font-semibold text-slate-500 dark:text-zinc-400 tabular-nums">
                            {catCount > 0 ? `${catCount} fonts` : 'Explore'}
                          </span>
                        </div>
                        <h3 className="font-bold text-[#18181B] dark:text-zinc-100 group-hover:text-[#4F46E5] dark:group-hover:text-[#818CF8] transition-colors text-lg">
                          {cat}
                        </h3>
                      </div>

                      <div className="mt-4 pt-3 border-t border-slate-200/70 dark:border-[#27272A] flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-zinc-400 group-hover:text-[#4F46E5] dark:group-hover:text-[#818CF8]">
                        <span>View collection</span>
                        <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
