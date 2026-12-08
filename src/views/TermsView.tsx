import { FileText, ShieldCheck, Scale, AlertTriangle, Copyright, HelpCircle, Globe } from 'lucide-react';

export function TermsView() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Header */}
      <div className="text-center space-y-3 border-b border-slate-200 dark:border-[#1B3552] pb-8">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#0070F3] dark:text-[#60A5FA]">
          Legal Agreement
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0A2540] dark:text-white tracking-tight">
          Terms of Service
        </h1>
        <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          Please review these Terms of Service carefully before browsing, testing, or downloading fonts from Fontora.
        </p>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Last Updated: December 2026 • Effective Worldwide
        </p>
      </div>

      {/* Terms Content Sections */}
      <div className="space-y-6 text-slate-600 dark:text-slate-300 leading-relaxed">
        {[
          {
            icon: FileText,
            title: '1. Acceptance of Terms',
            body: 'By accessing or using Fontora (https://fontora-ten.vercel.app/), you agree to be bound by these Terms of Service and our Privacy Policy. If you do not agree with any part of these terms, please discontinue use of the website.',
          },
          {
            icon: ShieldCheck,
            title: '2. Acceptable Use of the Website',
            body: 'Fontora is provided for lawful discovery, live previewing, and individual font downloading. You agree not to scrape, mirror, automate bulk asset extraction, interfere with site security, or attempt to disrupt service availability.',
          },
          {
            icon: Scale,
            title: '3. Font Licenses & Commercial Usage',
            body: 'Each font listed on Fontora carries its own license specified on its detail page (such as the SIL Open Font License 1.1, Apache License 2.0, Ubuntu Font License, or a freeware community license). You are responsible for reviewing and complying with the applicable license terms prior to commercial deployment.',
          },
          {
            icon: Copyright,
            title: '4. Intellectual Property & Ownership',
            body: 'All typefaces, glyph designs, and brand marks remain the intellectual property of their respective designers, foundries, and copyright holders. Fontora does not claim ownership over listed typefaces and prohibits reselling or repackaging downloaded font files unless expressly permitted by the font’s license.',
          },
          {
            icon: FileText,
            title: '5. Accuracy of Font Metadata',
            body: 'Designer credits, file sizes, weights, and license classifications are compiled from public repositories and documentation. While we strive for accuracy, always verify the official license text bundled with or linked from the original source before commercial distribution.',
          },
          {
            icon: Globe,
            title: '6. Third-Party Links, CDNs & Advertising',
            body: 'Fontora utilizes public font CDNs (such as Google Fonts and jsDelivr) and displays third-party advertisements (including Google AdSense). We do not control and are not responsible for the content, availability, or privacy practices of external websites or advertisers.',
          },
          {
            icon: AlertTriangle,
            title: '7. Disclaimer of Warranties',
            body: 'The Fontora website, interactive Type Tester, and downloadable font files are provided on an "as is" and "as available" basis without warranties of any kind, whether express or implied, including fitness for a particular purpose or uninterrupted availability.',
          },
          {
            icon: AlertTriangle,
            title: '8. Limitation of Liability',
            body: 'To the fullest extent permitted by law, Fontora and its operators shall not be liable for any direct, indirect, incidental, or consequential damages resulting from your use of the website, typography tools, or downloaded font files.',
          },
          {
            icon: Copyright,
            title: '9. Copyright & DMCA Removal Requests',
            body: 'If you are a font creator or copyright holder and believe any listing infringes your intellectual property rights or requires attribution updates, please contact us via the Contact Us page or at azizme12345@gmail.com for prompt review.',
          },
          {
            icon: FileText,
            title: '10. Modifications to These Terms',
            body: 'We reserve the right to revise these Terms of Service at any time. Updated terms take effect immediately upon posting with a revised "Last Updated" date at the top of this page.',
          },
          {
            icon: HelpCircle,
            title: '11. Contact Information',
            body: 'If you have questions regarding these Terms of Service, please reach out through our Contact Us page or email azizme12345@gmail.com.',
          },
        ].map((section) => {
          const Icon = section.icon;
          return (
            <section key={section.title} className="fontora-card p-8 space-y-3">
              <div className="flex items-center gap-3 text-[#0A2540] dark:text-white">
                <div className="w-10 h-10 rounded-lg bg-[#F7F9FC] dark:bg-[#08192B] text-[#0070F3] dark:text-[#60A5FA] border border-slate-200 dark:border-[#1B3552] flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h2 className="text-xl font-bold">{section.title}</h2>
              </div>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
                {section.body}
              </p>
            </section>
          );
        })}
      </div>
    </div>
  );
}
