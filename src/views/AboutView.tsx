import {
  ShieldCheck,
  Lock,
  Copyright,
  CheckCircle2,
  Target,
  SlidersHorizontal,
  Globe2,
  Download,
  Code2,
} from 'lucide-react';

export function AboutView() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Header */}
      <div className="text-center space-y-3 border-b border-slate-200 dark:border-[#1B3552] pb-8">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#0070F3] dark:text-[#60A5FA]">
          About Us
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0A2540] dark:text-white tracking-tight">
          About Fontora &amp; Our Typography Toolkit
        </h1>
        <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          Fontora is a free multilingual font discovery and live preview platform designed for graphic designers, web developers, and digital publishers working across Urdu, Arabic, Hindi, English, and Roman Urdu scripts.
        </p>
      </div>

      {/* Sections */}
      <div className="space-y-8 text-slate-600 dark:text-slate-300 leading-relaxed">
        {/* Mission */}
        <section className="fontora-card p-8 space-y-4">
          <div className="flex items-center gap-3 text-[#0A2540] dark:text-slate-100">
            <div className="w-10 h-10 rounded-lg bg-[#F7F9FC] dark:bg-[#08192B] text-[#0070F3] dark:text-[#60A5FA] border border-slate-200 dark:border-[#1B3552] flex items-center justify-center">
              <Target className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold">Our Mission &amp; Platform Purpose</h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Typography bridges culture, readability, and digital identity. While Latin typefaces benefit from dozens of preview tools, South Asian and Middle Eastern scripts—including Nastaleeq, Naskh, Kufi, and Devanagari—often lack unified, browser-native testing environments. Fontora solves this by organizing 140+ curated fonts into one clean, fast, registration-free directory.
          </p>
        </section>

        {/* Font Tool Features */}
        <section className="fontora-card p-8 space-y-6">
          <div className="flex items-center gap-3 text-[#0A2540] dark:text-slate-100">
            <div className="w-10 h-10 rounded-lg bg-[#F7F9FC] dark:bg-[#08192B] text-[#0070F3] dark:text-[#60A5FA] border border-slate-200 dark:border-[#1B3552] flex items-center justify-center">
              <SlidersHorizontal className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold">Core Font Tool Features</h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Every typeface listed on Fontora includes interactive inspection utilities so you can evaluate real rendering quality before downloading or embedding a font in your project:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-[#F7F9FC] dark:bg-[#08192B] p-5 rounded-lg border border-slate-200 dark:border-[#1B3552] space-y-2">
              <div className="flex items-center gap-2 text-[#0A2540] dark:text-slate-100 font-bold text-sm">
                <SlidersHorizontal className="w-4 h-4 text-[#0070F3] dark:text-[#60A5FA]" />
                <h3>Interactive Type Tester</h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                Enter custom headlines or sample phrases, adjust preview sizing dynamically from 14px to 72px, and copy styled sample text in one click.
              </p>
            </div>
            <div className="bg-[#F7F9FC] dark:bg-[#08192B] p-5 rounded-lg border border-slate-200 dark:border-[#1B3552] space-y-2">
              <div className="flex items-center gap-2 text-[#0A2540] dark:text-slate-100 font-bold text-sm">
                <Globe2 className="w-4 h-4 text-[#0070F3] dark:text-[#60A5FA]" />
                <h3>Automatic RTL &amp; LTR Shaping</h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                Built-in directional support renders right-to-left (RTL) Urdu Nastaleeq and Arabic ligatures alongside left-to-right (LTR) Hindi, English, and Roman Urdu text.
              </p>
            </div>
            <div className="bg-[#F7F9FC] dark:bg-[#08192B] p-5 rounded-lg border border-slate-200 dark:border-[#1B3552] space-y-2">
              <div className="flex items-center gap-2 text-[#0A2540] dark:text-slate-100 font-bold text-sm">
                <Code2 className="w-4 h-4 text-[#0070F3] dark:text-[#60A5FA]" />
                <h3>Ready-to-Use CSS Snippets</h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                Each font detail page provides copyable <code className="font-mono text-xs">@font-face</code> rules, pairing recommendations, and step-by-step installation guides for Windows, macOS, Android, and iOS.
              </p>
            </div>
            <div className="bg-[#F7F9FC] dark:bg-[#08192B] p-5 rounded-lg border border-slate-200 dark:border-[#1B3552] space-y-2">
              <div className="flex items-center gap-2 text-[#0A2540] dark:text-slate-100 font-bold text-sm">
                <Download className="w-4 h-4 text-[#0070F3] dark:text-[#60A5FA]" />
                <h3>Direct Downloads &amp; Local Bookmarks</h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                Download TTF/OTF packages directly with zero login walls, and save favorite typefaces locally in your browser for future projects.
              </p>
            </div>
          </div>
        </section>

        {/* Licensing Policy */}
        <section className="fontora-card p-8 space-y-4">
          <div className="flex items-center gap-3 text-[#0A2540] dark:text-slate-100">
            <div className="w-10 h-10 rounded-lg bg-[#F7F9FC] dark:bg-[#08192B] text-[#0070F3] dark:text-[#60A5FA] border border-slate-200 dark:border-[#1B3552] flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold">Font Licensing &amp; Usage Standards</h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Fonts cataloged on Fontora originate from verified open-source repositories (such as the SIL Open Font License 1.1, Apache License 2.0, and Ubuntu Font License), academic calligraphy projects, and community freeware releases.
          </p>
          <div className="bg-[#F7F9FC] dark:bg-[#08192B] rounded-lg p-5 border border-slate-200 dark:border-[#1B3552] space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#0070F3] dark:text-[#60A5FA] shrink-0 mt-0.5" />
              <span><strong className="text-[#0A2540] dark:text-slate-100">Open-Source Typefaces:</strong> Free for personal and commercial web, app, and print usage under their respective open licenses (e.g., SIL OFL 1.1, Apache 2.0).</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#0070F3] dark:text-[#60A5FA] shrink-0 mt-0.5" />
              <span><strong className="text-[#0A2540] dark:text-slate-100">Community &amp; Freeware Fonts:</strong> Released for personal and general design work; please verify the specific license badge shown on each font page before commercial redistribution.</span>
            </div>
          </div>
        </section>

        {/* Privacy & Data Summary */}
        <section className="fontora-card p-8 space-y-4">
          <div className="flex items-center gap-3 text-[#0A2540] dark:text-slate-100">
            <div className="w-10 h-10 rounded-lg bg-[#F7F9FC] dark:bg-[#08192B] text-[#0070F3] dark:text-[#60A5FA] border border-slate-200 dark:border-[#1B3552] flex items-center justify-center">
              <Lock className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold">Respectful &amp; Lightweight Architecture</h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Fontora requires no account registration or personal login. Saved favorites and display theme preferences remain stored locally on your device via browser <code className="bg-[#F7F9FC] dark:bg-[#08192B] px-1.5 py-0.5 rounded text-xs font-mono">localStorage</code>.
          </p>
        </section>

        {/* Copyright & Attributions */}
        <section className="fontora-card p-8 space-y-4">
          <div className="flex items-center gap-3 text-[#0A2540] dark:text-slate-100">
            <div className="w-10 h-10 rounded-lg bg-[#F7F9FC] dark:bg-[#08192B] text-[#0070F3] dark:text-[#60A5FA] border border-slate-200 dark:border-[#1B3552] flex items-center justify-center">
              <Copyright className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold">Copyright &amp; Designer Attributions</h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            All typefaces, names, and trademarks remain the intellectual property of their respective designers and foundries. If you are a type designer or rights holder and would like attribution updated or a listing removed, please reach out through our Contact Us page.
          </p>
        </section>
      </div>
    </div>
  );
}
