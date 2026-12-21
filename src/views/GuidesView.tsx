import { useState, useMemo } from 'react';
import { TYPOGRAPHY_GUIDES, TypographyGuide } from '../data/guides';
import { BookOpen, Clock, ArrowRight } from 'lucide-react';

interface GuidesViewProps {
  navigate: (route: string) => void;
}

export function GuidesView({ navigate }: GuidesViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(TYPOGRAPHY_GUIDES.map((g) => g.category)));
    return ['All', ...unique];
  }, []);

  const filteredGuides = useMemo(() => {
    if (selectedCategory === 'All') return TYPOGRAPHY_GUIDES;
    return TYPOGRAPHY_GUIDES.filter((g) => g.category === selectedCategory);
  }, [selectedCategory]);

  const handleOpenGuide = (guide: TypographyGuide) => {
    navigate(`guides/${guide.slug}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4 border-b border-slate-200 dark:border-[#1B3552] pb-8">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#0070F3] dark:text-[#60A5FA]">
          Editorial Knowledge Hub
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0A2540] dark:text-white tracking-tight">
          Typography Guides &amp; Tutorials
        </h1>
        <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
          Practical, original articles covering Urdu Nastaleeq vs. Naskh, Arabic calligraphy styles, Hindi Devanagari shaping, CSS{' '}
          <code className="font-mono text-xs bg-white dark:bg-[#0B1E33] px-1.5 py-0.5 rounded border border-slate-200 dark:border-[#1B3552]">
            @font-face
          </code>{' '}
          performance, font licensing, and mobile installation.
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              selectedCategory === cat
                ? 'bg-[#0070F3] text-white shadow-2xs'
                : 'bg-white text-[#0A2540] border border-slate-200 hover:bg-slate-50 dark:bg-[#0B1E33] dark:text-slate-300 dark:border-[#1B3552] dark:hover:bg-[#102A45]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Guides Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredGuides.map((guide) => (
          <article
            key={guide.slug}
            className="fontora-card p-6 flex flex-col justify-between gap-5 hover:border-[#0070F3]/60 transition-all duration-150 group"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-[#0070F3] dark:text-[#60A5FA]">
                  {guide.category}
                </span>
                <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                  <Clock className="w-3.5 h-3.5" />
                  {guide.readTime}
                </span>
              </div>

              <h2 className="text-lg font-bold text-[#0A2540] dark:text-white leading-snug group-hover:text-[#0070F3] dark:group-hover:text-[#60A5FA] transition-colors">
                <a
                  href={`/guides/${guide.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleOpenGuide(guide);
                  }}
                >
                  {guide.title}
                </a>
              </h2>

              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {guide.excerpt}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-[#1B3552] flex items-center justify-between text-xs">
              <span className="text-slate-500 dark:text-slate-400">
                Updated {guide.updatedDate}
              </span>
              <a
                href={`/guides/${guide.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleOpenGuide(guide);
                }}
                className="inline-flex items-center gap-1 font-semibold text-[#0070F3] dark:text-[#60A5FA] hover:underline"
              >
                <span>Read Guide</span>
                <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 transition-transform" />
              </a>
            </div>
          </article>
        ))}
      </div>

      {/* Editorial Quality Note */}
      <section className="fontora-card p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center gap-5">
        <div className="w-11 h-11 rounded-lg bg-[#F7F9FC] dark:bg-[#08192B] border border-slate-200 dark:border-[#1B3552] text-[#0070F3] dark:text-[#60A5FA] flex items-center justify-center shrink-0">
          <BookOpen className="w-5 h-5" />
        </div>
        <div className="space-y-1 flex-1">
          <h2 className="text-base font-bold text-[#0A2540] dark:text-white">
            Written for Practical Multilingual Design &amp; Publishing
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Every guide in our hub is curated and reviewed by the Fontora Editorial Team to solve real workflow problems—from enabling Middle Eastern text composers in Adobe apps to keeping Core Web Vitals fast when embedding heavy Urdu and Arabic webfonts.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('contact')}
          className="px-4 py-2.5 bg-[#0070F3] hover:bg-[#005CC8] text-white text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Suggest a Topic
        </button>
      </section>
    </div>
  );
}
