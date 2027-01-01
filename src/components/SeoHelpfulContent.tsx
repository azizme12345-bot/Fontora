import { ShieldCheck, Sparkles, Download } from 'lucide-react';

export function SeoHelpfulContent() {
  return (
    <div className="border-t border-zinc-200 dark:border-zinc-800 pt-12 space-y-12">
      {/* Section Heading & 3-Card Highlights */}
      <section className="space-y-6" aria-labelledby="why-fontora-heading">
        <div className="max-w-2xl space-y-2">
          <h2
            id="why-fontora-heading"
            className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-zinc-50 tracking-tight"
          >
            Why Creators Choose Fontora
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
            An independent font library built to help designers, writers, and publishers find dependable typography without clutter or sign-ups.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <article className="fontora-card p-6 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/12 border border-indigo-500/25 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
              <ShieldCheck className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100">
              Clear &amp; Open Licensing
            </h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Each font lists its upstream license summary and source file so you can check the included license terms before using it in personal, client, web, or print projects.
            </p>
          </article>

          <article className="fontora-card p-6 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/12 border border-indigo-500/25 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
              <Sparkles className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100">
              Test With Real Words
            </h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Type your own headline, quote, or brand name in Urdu, Arabic, Hindi, English, or Roman Urdu to see how each typeface feels before downloading.
            </p>
          </article>

          <article className="fontora-card p-6 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/12 border border-indigo-500/25 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
              <Download className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100">
              Ready for Every Project
            </h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Download clean font files directly for desktop design software, mobile editing apps, social media graphics, and modern websites with zero waiting.
            </p>
          </article>
        </div>
      </section>

      {/* Editorial Guide Block */}
      <article className="fontora-card p-6 sm:p-8 space-y-4">
        <h3 className="text-lg sm:text-xl font-bold text-zinc-900 dark:text-zinc-100">
          How to Pick and Pair Fonts for Your Next Design
        </h3>
        <div className="space-y-3 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-4xl">
          <p>
            Great typography gives every design an immediate sense of mood and clarity. Start by choosing one expressive typeface for headlines, posters, or thumbnails, then match it with a calm, clean companion font for longer paragraphs so readers stay comfortable from start to finish.
          </p>
          <p>
            Before committing to a final style, preview your actual title and body text side by side on both large and small sizes. What looks bold on a desktop banner can feel tight on a phone screen—testing real sentences takes a few seconds and makes the finished layout look intentional and polished.
          </p>
        </div>
      </article>

      {/* Frequently Asked Questions */}
      <section className="space-y-5" aria-labelledby="faq-heading">
        <h3
          id="faq-heading"
          className="text-lg sm:text-xl font-bold text-zinc-900 dark:text-zinc-100"
        >
          Frequently Asked Questions
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="fontora-card p-5 space-y-1.5">
            <h4 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
              Are fonts on Fontora free for commercial use?
            </h4>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Many fonts here use open-source licenses such as SIL OFL or Apache 2.0, which allow free personal and commercial work. Always check the license badge on the font page before publishing.
            </p>
          </div>

          <div className="fontora-card p-5 space-y-1.5">
            <h4 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
              Can I preview my own text before downloading?
            </h4>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Yes. Enter any phrase in the preview bar above or open any font page to inspect sizes, weights, and full appearance immediately without installing anything first.
            </p>
          </div>

          <div className="fontora-card p-5 space-y-1.5">
            <h4 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
              How do I install a downloaded font?
            </h4>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Open the downloaded file on Windows and click Install, or double-click on macOS to add it via Font Book. Mobile editors like PixelLab and CapCut let you import the file directly from your downloads folder.
            </p>
          </div>

          <div className="fontora-card p-5 space-y-1.5">
            <h4 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
              Do I need an account to save or download fonts?
            </h4>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              No sign-up is required. You can browse, compare, save favorites right in your browser, and download any font file immediately at no cost.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
