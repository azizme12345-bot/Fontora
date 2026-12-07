import { FileText, ShieldCheck, Scale, AlertTriangle, Copyright, HelpCircle } from 'lucide-react';

export function TermsView() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Header */}
      <div className="text-center space-y-3 border-b border-slate-200 dark:border-[#1B3552] pb-8">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#0070F3] dark:text-[#60A5FA]">
          Legal Agreement
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0A2540] dark:text-white tracking-tight">
          Terms of Use
        </h1>
        <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          Please review these terms carefully before exploring, testing, or downloading fonts from Fontora.
        </p>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Last Updated: November 2026 • Effective Worldwide
        </p>
      </div>

      {/* Terms Content Sections */}
      <div className="space-y-6 text-slate-600 dark:text-slate-300 leading-relaxed">
        {[
          {
            icon: FileText,
            title: '1. Acceptance of Terms',
            body: 'By using Fontora, you agree to these terms. If you do not agree, please do not use the website.',
          },
          {
            icon: ShieldCheck,
            title: '2. Use of the Website',
            body: 'Fontora is provided to find, preview, and download fonts for lawful purposes. Do not try to disrupt the site, misuse it, or copy it in bulk.',
          },
          {
            icon: Scale,
            title: '3. Font Licenses',
            body: 'Each font has its own license, shown on its font page (for example SIL Open Font License, Apache License 2.0, Ubuntu Font License, or a free community license). You must follow the license of each font. Some fonts may limit commercial use, so check the license before using a font in a commercial project.',
          },
          {
            icon: Copyright,
            title: '4. Ownership',
            body: "Fonts belong to their designers and foundries. Fontora does not claim ownership of any font. Do not sell font files on their own unless the font's license allows it.",
          },
          {
            icon: FileText,
            title: '5. Accuracy of Information',
            body: 'Font names, designer names, and license details come from public sources and may contain mistakes. Check the original source before commercial use.',
          },
          {
            icon: ShieldCheck,
            title: '6. Third-Party Services',
            body: 'Font files are served through public content delivery networks and original font sources. Fontora is not responsible for the availability of those services.',
          },
          {
            icon: AlertTriangle,
            title: '7. Disclaimer',
            body: 'The website and fonts are provided "as is", without warranties of any kind.',
          },
          {
            icon: AlertTriangle,
            title: '8. Limitation of Liability',
            body: 'Fontora is not liable for any loss that comes from using the website or its fonts.',
          },
          {
            icon: Copyright,
            title: '9. Copyright and Removal Requests',
            body: 'If you believe any content infringes your rights, contact us through the Contact & DMCA page. We review valid requests.',
          },
          {
            icon: FileText,
            title: '10. Changes to These Terms',
            body: 'We may update these terms from time to time. The "Last Updated" date at the top shows the latest version.',
          },
          {
            icon: HelpCircle,
            title: '11. Contact',
            body: 'For questions about these terms, use the Contact page.',
          },
        ].map((section) => {
          const Icon = section.icon;
          return (
            <div key={section.title} className="fontora-card p-8 space-y-3">
              <div className="flex items-center gap-3 text-[#0A2540] dark:text-white">
                <div className="w-10 h-10 rounded-lg bg-[#F7F9FC] dark:bg-[#08192B] text-[#0070F3] dark:text-[#60A5FA] border border-slate-200 dark:border-[#1B3552] flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h2 className="text-xl font-bold">{section.title}</h2>
              </div>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
                {section.body}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
