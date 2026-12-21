import { useState } from 'react';
import { TypographyGuide, TYPOGRAPHY_GUIDES } from '../data/guides';
import { Font } from '../data/fonts';
import {
  ArrowLeft,
  Clock,
  Calendar,
  User,
  Copy,
  Check,
  Code2,
  CheckCircle2,
  HelpCircle,
  ArrowRight,
} from 'lucide-react';

interface GuideDetailViewProps {
  guide: TypographyGuide;
  allFonts: Font[];
  navigate: (route: string) => void;
  onSelectFont: (font: Font) => void;
}

export function GuideDetailView({
  guide,
  allFonts,
  navigate,
  onSelectFont,
}: GuideDetailViewProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyCode = async (id: string, code: string) => {
    try {
      if (
        typeof navigator !== 'undefined' &&
        navigator.clipboard &&
        typeof navigator.clipboard.writeText === 'function'
      ) {
        await navigator.clipboard.writeText(code);
      } else if (typeof document !== 'undefined') {
        const textarea = document.createElement('textarea');
        textarea.value = code;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Ignore clipboard failures in restricted contexts
    }
  };

  const relatedFonts = guide.relatedFontSlugs
    .map((slug) => allFonts.find((f) => f.slug === slug))
    .filter((f): f is Font => Boolean(f));

  const otherGuides = TYPOGRAPHY_GUIDES.filter((g) => g.slug !== guide.slug).slice(0, 3);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Breadcrumb Back */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
        <button
          type="button"
          onClick={() => navigate('guides')}
          className="inline-flex items-center gap-1.5 font-semibold text-slate-600 dark:text-slate-300 hover:text-[#0070F3] dark:hover:text-[#60A5FA] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Typography Guides</span>
        </button>
        <span aria-hidden="true">/</span>
        <span className="truncate text-[#0A2540] dark:text-slate-100 font-medium">
          {guide.shortTitle}
        </span>
      </nav>

      {/* Article */}
      <article className="space-y-8">
        {/* Header Card */}
        <header className="fontora-card p-8 sm:p-10 space-y-5">
          <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-slate-500 dark:text-slate-400">
            <span className="font-semibold text-[#0070F3] dark:text-[#60A5FA] uppercase tracking-wider">
              {guide.category}
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {guide.readTime}
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              Updated {guide.updatedDate}
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <User className="w-3.5 h-3.5" />
              {guide.author}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0A2540] dark:text-white tracking-tight leading-tight">
            {guide.title}
          </h1>

          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            {guide.excerpt}
          </p>

          {/* Quick Jump Links */}
          <div className="pt-4 border-t border-slate-100 dark:border-[#1B3552] flex flex-wrap gap-2">
            {guide.sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-[#F7F9FC] dark:bg-[#08192B] text-[#0A2540] dark:text-slate-200 border border-slate-200 dark:border-[#1B3552] hover:border-[#0070F3] transition-colors"
              >
                {section.heading}
              </a>
            ))}
          </div>
        </header>

        {/* Sections */}
        {guide.sections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            className="fontora-card p-8 sm:p-10 space-y-5 scroll-mt-24"
          >
            <h2 className="text-xl sm:text-2xl font-bold text-[#0A2540] dark:text-white border-b border-slate-100 dark:border-[#1B3552] pb-3">
              {section.heading}
            </h2>

            <div className="space-y-4 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {section.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            {section.bullets && (
              <ul className="space-y-2.5 bg-[#F7F9FC] dark:bg-[#08192B] p-5 rounded-lg border border-slate-200/80 dark:border-[#1B3552] text-sm text-slate-700 dark:text-slate-300">
                {section.bullets.map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#0070F3] dark:text-[#60A5FA] shrink-0 mt-0.5" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            )}

            {section.table && (
              <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-[#1B3552]">
                <table className="w-full text-left text-xs sm:text-sm border-collapse">
                  <thead>
                    <tr className="bg-[#F7F9FC] dark:bg-[#08192B] text-[#0A2540] dark:text-white border-b border-slate-200 dark:border-[#1B3552]">
                      {section.table.headers.map((header, idx) => (
                        <th key={idx} className="px-4 py-3 font-bold whitespace-nowrap">
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-[#1B3552] bg-white dark:bg-[#0B1E33]">
                    {section.table.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="text-slate-600 dark:text-slate-300">
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`px-4 py-3 ${cIdx === 0 ? 'font-semibold text-[#0A2540] dark:text-slate-100' : ''}`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {section.codeSnippet && (
              <div className="bg-[#0A2540] dark:bg-[#061322] rounded-lg border border-[#1B3552] overflow-hidden">
                <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
                  <span className="text-xs font-semibold text-slate-200 flex items-center gap-2">
                    <Code2 className="w-4 h-4 text-[#60A5FA]" />
                    <span>{section.codeSnippet.label}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopyCode(section.id, section.codeSnippet!.code)}
                    className="px-3 py-1.5 bg-white/10 hover:bg-white/15 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    {copiedId === section.id ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    <span>{copiedId === section.id ? 'Copied' : 'Copy Code'}</span>
                  </button>
                </div>
                <pre
                  dir="ltr"
                  className="p-4 text-xs text-slate-200 overflow-x-auto font-mono leading-relaxed text-left"
                >
                  <code>{section.codeSnippet.code}</code>
                </pre>
              </div>
            )}
          </section>
        ))}

        {/* FAQ */}
        {guide.faq.length > 0 && (
          <section className="fontora-card p-8 sm:p-10 space-y-5">
            <div className="flex items-center gap-2 border-b border-slate-100 dark:border-[#1B3552] pb-3">
              <HelpCircle className="w-5 h-5 text-[#0070F3] dark:text-[#60A5FA]" />
              <h2 className="text-xl sm:text-2xl font-bold text-[#0A2540] dark:text-white">
                Frequently Asked Questions
              </h2>
            </div>
            <div className="space-y-4">
              {guide.faq.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-[#F7F9FC] dark:bg-[#08192B] p-5 rounded-lg border border-slate-200/80 dark:border-[#1B3552] space-y-1.5"
                >
                  <h3 className="font-bold text-[#0A2540] dark:text-white text-sm sm:text-base">
                    {item.question}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Related Fonts */}
        {relatedFonts.length > 0 && (
          <section className="fontora-card p-8 space-y-5">
            <div className="flex items-center justify-between gap-4 border-b border-slate-100 dark:border-[#1B3552] pb-3">
              <h2 className="text-lg sm:text-xl font-bold text-[#0A2540] dark:text-white">
                Recommended Fonts Mentioned in This Guide
              </h2>
              <button
                type="button"
                onClick={() => navigate('fonts')}
                className="text-xs font-semibold text-[#0070F3] dark:text-[#60A5FA] hover:underline cursor-pointer whitespace-nowrap"
              >
                All Fonts →
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {relatedFonts.map((font) => (
                <a
                  key={font.id}
                  href={`/fonts/${font.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectFont(font);
                  }}
                  className="p-4 rounded-lg bg-[#F7F9FC] dark:bg-[#08192B] border border-slate-200 dark:border-[#1B3552] hover:border-[#0070F3] transition-colors space-y-1.5 group"
                >
                  <div className="text-[11px] font-semibold text-[#0070F3] dark:text-[#60A5FA]">
                    {font.language} · {font.category}
                  </div>
                  <div className="font-bold text-sm text-[#0A2540] dark:text-white group-hover:text-[#0070F3] dark:group-hover:text-[#60A5FA] transition-colors">
                    {font.name}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {font.fontFormat} · {font.fileSize}
                  </div>
                </a>
              ))}
            </div>
          </section>
        )}
      </article>

      {/* Continue Reading */}
      <section className="space-y-4">
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-[#1B3552] pb-3">
          <h2 className="text-xl font-bold text-[#0A2540] dark:text-white">
            More Typography Guides
          </h2>
          <button
            type="button"
            onClick={() => navigate('guides')}
            className="text-xs font-semibold text-[#0070F3] dark:text-[#60A5FA] hover:underline cursor-pointer"
          >
            View All Guides →
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {otherGuides.map((other) => (
            <a
              key={other.slug}
              href={`/guides/${other.slug}`}
              onClick={(e) => {
                e.preventDefault();
                navigate(`guides/${other.slug}`);
              }}
              className="fontora-card p-5 space-y-2 hover:border-[#0070F3] transition-colors group flex flex-col justify-between"
            >
              <div className="space-y-1.5">
                <span className="text-[11px] font-semibold text-[#0070F3] dark:text-[#60A5FA]">
                  {other.category} · {other.readTime}
                </span>
                <h3 className="font-bold text-sm text-[#0A2540] dark:text-white leading-snug group-hover:text-[#0070F3] dark:group-hover:text-[#60A5FA]">
                  {other.shortTitle}
                </h3>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 dark:text-slate-400 group-hover:text-[#0070F3] dark:group-hover:text-[#60A5FA] pt-2">
                <span>Read</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
