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
      <div className="text-center max-w-3xl mx-auto space-y-4 border-b border-slate-200 dark:border-[#27272A] pb-8">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#4F46E5] dark:text-[#818CF8]">
          Editorial Knowledge Hub
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#18181B] dark:text-white tracking-tight">
          Typography Guides &amp; Tutorials
        </h1>
        <p className="text-slate-600 dark:text-zinc-300 text-sm sm:text-base leading-relaxed">
          Practical, original articles covering Urdu Nastaleeq vs. Naskh, Arabic calligraphy styles, Hindi Devanagari shaping, CSS{' '}
          <code className="font-mono text-xs bg-white dark:bg-[#121215] px-1.5 py-0.5 rounded border border-slate-200 dark:border-[#27272A]">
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
                ? 'bg-[#4F46E5] text-white shadow-2xs'
                : 'bg-white text-[#18181B] border border-slate-200 hover:bg-slate-50 dark:bg-[#121215] dark:text-zinc-300 dark:border-[#27272A] dark:hover:bg-[#18181B]'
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
            className="fontora-card p-6 flex flex-col justify-between gap-5 hover:border-[#4F46E5]/60 transition-all duration-150 group"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-[#4F46E5] dark:text-[#818CF8]">
                  {guide.category}
                </span>
                <span className="inline-flex items-center gap-1 text-slate-500 dark:text-zinc-400">
                  <Clock className="w-3.5 h-3.5" />
                  {guide.readTime}
                </span>
              </div>

              <h2 className="text-lg font-bold text-[#18181B] dark:text-white leading-snug group-hover:text-[#4F46E5] dark:group-hover:text-[#818CF8] transition-colors">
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

              <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">
                {guide.excerpt}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-[#27272A] flex items-center justify-between text-xs">
              <span className="text-slate-500 dark:text-zinc-400">
                Updated {guide.updatedDate}
              </span>
              <a
                href={`/guides/${guide.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleOpenGuide(guide);
                }}
                className="inline-flex items-center gap-1 font-semibold text-[#4F46E5] dark:text-[#818CF8] hover:underline"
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
        <div className="w-11 h-11 rounded-lg bg-[#FAFAFA] dark:bg-[#18181B] border border-slate-200 dark:border-[#27272A] text-[#4F46E5] dark:text-[#818CF8] flex items-center justify-center shrink-0">
          <BookOpen className="w-5 h-5" />
        </div>
        <div className="space-y-1 flex-1">
          <h2 className="text-base font-bold text-[#18181B] dark:text-white">
            Written for Practical Multilingual Design &amp; Publishing
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">
            Every guide in our hub is curated and reviewed by the Fontora Editorial Team to solve real workflow problems—from enabling Middle Eastern text composers in Adobe apps to keeping Core Web Vitals fast when embedding heavy Urdu and Arabic webfonts.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('contact')}
          className="px-4 py-2.5 bg-[#4F46E5] hover:bg-[#4338CA] text-white text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Suggest a Topic
        </button>
      </section>

      {/* Practical Foundations Overview */}
      <section className="fontora-card p-6 sm:p-8 space-y-6">
        <div className="space-y-2 border-b border-slate-100 dark:border-[#27272A] pb-4">
          <h2 className="text-2xl font-bold text-[#18181B] dark:text-white tracking-tight">
            Core Essentials: Installing Fonts, Web Usage &amp; Typography Basics
          </h2>
          <p className="text-sm text-slate-600 dark:text-zinc-300 leading-relaxed max-w-4xl">
            Good typography turns raw text into clear, welcoming communication. Whether you are preparing a printed brochure, editing short-form videos on a smartphone, or launching a multilingual website, following a reliable setup workflow saves hours of troubleshooting and keeps every script rendering smoothly across devices.
          </p>
        </div>

        <div className="space-y-5 text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">
          <div className="space-y-1.5">
            <h3 className="text-base font-bold text-[#18181B] dark:text-white">
              Installing Custom Fonts on Desktop &amp; Mobile Devices
            </h3>
            <p>
              Most downloadable font packages arrive as TrueType (TTF) or OpenType (OTF) files. On Windows 10 and 11, extract any compressed archive first, right-click the font file, and choose Install for all users so applications like Microsoft Word, Adobe Photoshop, and Premiere Pro detect it reliably. On macOS, double-click the file to preview its glyphs inside Apple Font Book and confirm installation. On Android, apps such as PixelLab, CapCut, and InShot import TTF files directly from your Downloads folder through their built-in custom font pickers. Always restart open design editors after adding new typefaces, because desktop software caches font lists at launch.
            </p>
          </div>

          <div className="space-y-1.5">
            <h3 className="text-base font-bold text-[#18181B] dark:text-white">
              Using Fonts on Websites Without Hurting Speed
            </h3>
            <p>
              When embedding fonts on a website, load only the weights your layout genuinely needs—typically Regular, Medium or SemiBold, and Bold. In CSS, declare your typeface using{' '}
              <code className="font-mono text-xs bg-[#FAFAFA] dark:bg-[#18181B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-[#27272A]">
                @font-face
              </code>{' '}
              with{' '}
              <code className="font-mono text-xs bg-[#FAFAFA] dark:bg-[#18181B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-[#27272A]">
                font-display: swap
              </code>{' '}
              so visitors can read text immediately while custom files download in the background. Serve compressed WOFF2 files ahead of TTF when self-hosting, and apply{' '}
              <code className="font-mono text-xs bg-[#FAFAFA] dark:bg-[#18181B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-[#27272A]">
                unicode-range
              </code>{' '}
              rules so pages only download character subsets for scripts actually displayed on screen. For Urdu and Arabic content, explicitly set{' '}
              <code className="font-mono text-xs bg-[#FAFAFA] dark:bg-[#18181B] px-1.5 py-0.5 rounded border border-slate-200 dark:border-[#27272A]">
                dir=&quot;rtl&quot;
              </code>{' '}
              along with accurate language tags (<code className="font-mono text-xs">lang=&quot;ur&quot;</code>, <code className="font-mono text-xs">lang=&quot;ar&quot;</code>, or <code className="font-mono text-xs">lang=&quot;hi&quot;</code>) so browsers apply authentic ligature shaping and bidi ordering.
            </p>
          </div>

          <div className="space-y-1.5">
            <h3 className="text-base font-bold text-[#18181B] dark:text-white">
              Fundamental Principles of Clean Typography
            </h3>
            <p>
              Strong layouts rely on clear visual hierarchy, balanced spacing, and restrained contrast. Establish distinct size and weight steps between headings, subheadings, and body copy so readers can scan effortlessly. Keep body line length comfortable—roughly 50 to 75 characters on desktop screens—and calibrate line height to match the script. Latin sans-serif paragraphs read smoothly around 1.5 to 1.65, Hindi Devanagari benefits from 1.6 to 1.75 to clear upper and lower vowel marks, horizontal Arabic or Urdu Naskh works best near 1.75 to 1.9, and cascading Urdu Nastaleeq needs 2.0 to 2.5 to prevent overlapping lines. Equally important, always keep letter-spacing strictly at zero for Urdu, Arabic, and Devanagari so connected cursive strokes and the Hindi shirorekha bar never break apart.
            </p>
          </div>

          <div className="space-y-1.5">
            <h3 className="text-base font-bold text-[#18181B] dark:text-white">
              Testing Contrast, Devices &amp; Licensing Before Publishing
            </h3>
            <p>
              Before finalizing any client deliverable or publishing a web page, preview real sentences containing numbers, punctuation, and mixed English terms on both bright desktop monitors and smaller mobile phones. Verify strong foreground-to-background contrast so captions stay effortless to read in daylight. Finally, check the upstream license file (such as SIL Open Font License 1.1, Apache License 2.0, or Ubuntu Font License 1.0) bundled with your chosen typeface to confirm permitted personal, commercial, and embedding uses.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
