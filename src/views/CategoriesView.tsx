import { LANGUAGES, CATEGORIES_BY_LANGUAGE, Font } from '../data/fonts';
import { ArrowRight, Sparkles } from 'lucide-react';

interface CategoriesViewProps {
  fonts: Font[];
  navigate: (route: string, params?: any) => void;
}

export function CategoriesView({ fonts, navigate }: CategoriesViewProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Header */}
      <div className="border-b border-neutral-200 dark:border-neutral-800 pb-6">
        <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">Taxonomy</span>
        <h1 className="text-3xl sm:text-4xl font-black text-neutral-900 dark:text-white mt-1 tracking-tight">
          Font Categories &amp; Languages
        </h1>
        <p className="text-neutral-600 dark:text-neutral-300 text-sm mt-1">
          Explore our structured library categorized by linguistic scripts and aesthetic design styles.
        </p>
        <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-3xl mt-3">
          Fonts grouped by style, such as Nastaleeq, Naskh, Calligraphy, Serif, Sans-Serif, and Handwriting. Choose the style you need first, then pick a font inside that group. This makes it easier to compare fonts that serve the same purpose.
        </p>
      </div>

      {/* Language sections */}
      <div className="space-y-10">
        {LANGUAGES.map((lang) => {
          const categories = CATEGORIES_BY_LANGUAGE[lang] || [];
          const langFonts = fonts.filter((f) => f.language === lang);

          return (
            <div key={lang} className="bg-white dark:bg-neutral-900 rounded-3xl border border-neutral-200/90 dark:border-neutral-800 p-6 sm:p-8 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-neutral-100 dark:border-neutral-800">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-600 text-white flex items-center justify-center font-bold text-xl shadow-md">
                    {lang[0]}
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-neutral-900 dark:text-white">{lang} Fonts</h2>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 tabular-nums">{langFonts.length} typefaces available in directory</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => navigate('fonts', { language: lang })}
                  className="px-5 py-2.5 bg-neutral-900 hover:bg-indigo-600 dark:bg-indigo-600 dark:hover:bg-indigo-500 text-white text-xs font-semibold rounded-xl transition-colors flex items-center gap-1.5 self-start sm:self-auto shadow-2xs cursor-pointer"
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
                    <div
                      key={cat}
                      onClick={() => navigate('fonts', { language: lang, category: cat })}
                      className="group bg-neutral-50 dark:bg-neutral-950 hover:bg-indigo-50/70 dark:hover:bg-indigo-950/40 p-5 rounded-2xl border border-neutral-200 dark:border-neutral-800 hover:border-indigo-300 dark:hover:border-indigo-600/70 cursor-pointer transition-all duration-200 hover:-translate-y-0.5 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-[10px] font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                            {lang} Style
                          </span>
                          <span className="text-[11px] font-semibold text-neutral-500 dark:text-neutral-400 group-hover:text-indigo-700 dark:group-hover:text-indigo-300 transition-colors tabular-nums">
                            {catCount > 0 ? `${catCount} fonts` : 'Explore'}
                          </span>
                        </div>
                        <h3 className="font-bold text-neutral-900 dark:text-neutral-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors text-lg">
                          {cat}
                        </h3>
                      </div>

                      <div className="mt-4 pt-3 border-t border-neutral-200/70 dark:border-neutral-800 flex items-center justify-between text-xs font-semibold text-neutral-600 dark:text-neutral-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
                        <span>View collection</span>
                        <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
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
