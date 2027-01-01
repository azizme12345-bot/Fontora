import { FileText, ShieldCheck, Scale, AlertTriangle, Copyright, HelpCircle, Globe } from 'lucide-react';

export function TermsView() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Header */}
      <div className="text-center space-y-3 border-b border-slate-200 dark:border-[#27272A] pb-8">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#4F46E5] dark:text-[#818CF8]">
          Legal Agreement
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#18181B] dark:text-white tracking-tight">
          Terms of Service
        </h1>
        <p className="text-slate-600 dark:text-zinc-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          Please review these Terms of Service carefully before browsing, testing, or downloading fonts from Fontora.
        </p>
        <p className="text-xs text-slate-500 dark:text-zinc-400">
          Last Updated: December 2026 • Effective Worldwide
        </p>
      </div>

      {/* Terms Content Sections */}
      <div className="space-y-6 text-slate-600 dark:text-zinc-300 leading-relaxed">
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
            body: 'Each font file is governed by its own upstream license (such as the SIL Open Font License 1.1, Apache License 2.0, or Ubuntu Font License 1.0). Fontora does not grant commercial rights on behalf of font authors. Before using any downloaded font commercially, inspect the actual downloaded filename and verify the official license text from the font’s upstream repository.',
          },
          {
            icon: Copyright,
            title: '4. Intellectual Property & Ownership',
            body: 'All typefaces, glyph designs, and brand marks remain the intellectual property of their respective designers, foundries, and copyright holders. Fontora does not claim ownership over listed typefaces and does not permit reselling downloaded font files unless expressly allowed by the font’s license.',
          },
          {
            icon: FileText,
            title: '5. Accuracy of Font Metadata & Substitute Files',
            body: 'Metadata such as designer credits, file sizes, weights, and licenses is compiled from public repositories. Where a legacy listing does not host its original binary, Fontora identifies the open-source substitute font file served instead. Always verify the downloaded file and its official source before distribution.',
          },
          {
            icon: Globe,
            title: '6. Third-Party Links, CDNs & Advertising',
            body: 'Fontora relies on third-party services including Google Fonts, jsDelivr, Vercel hosting, and Google AdSense advertising. We do not control and are not responsible for the uptime, content, or privacy practices of external websites, CDNs, or advertisers.',
          },
          {
            icon: AlertTriangle,
            title: '7. Disclaimer of Warranties',
            body: 'The Fontora website, preview tools, and links to external font files are provided on an "as is" and "as available" basis without warranties of any kind, whether express or implied, including uninterrupted availability, accuracy of third-party metadata, or fitness for a particular purpose.',
          },
          {
            icon: AlertTriangle,
            title: '8. Limitation of Liability',
            body: 'To the fullest extent permitted by applicable law, Fontora and its operators are not liable for direct, indirect, incidental, or consequential damages arising from your use of this website, reliance on listed metadata, or downloaded font files.',
          },
          {
            icon: Copyright,
            title: '9. Copyright & DMCA Removal Requests',
            body: 'If you are a font designer or rights holder and want attribution corrected or a listing removed, please contact us via the Contact Us page or email azizme12345@gmail.com with the listing URL and details so we can review promptly.',
          },
          {
            icon: FileText,
            title: '10. Changes to These Terms',
            body: 'We may update these Terms of Service from time to time. Changes take effect when posted on this page with an updated "Last Updated" date.',
          },
          {
            icon: HelpCircle,
            title: '11. Contact Information',
            body: 'Questions about these Terms can be sent to azizme12345@gmail.com or through the Contact Us page.',
          },
        ].map((section) => {
          const Icon = section.icon;
          return (
            <section key={section.title} className="fontora-card p-8 space-y-3">
              <div className="flex items-center gap-3 text-[#18181B] dark:text-white">
                <div className="w-10 h-10 rounded-lg bg-[#FAFAFA] dark:bg-[#18181B] text-[#4F46E5] dark:text-[#818CF8] border border-slate-200 dark:border-[#27272A] flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h2 className="text-xl font-bold">{section.title}</h2>
              </div>
              <p className="text-sm sm:text-base text-slate-600 dark:text-zinc-300">
                {section.body}
              </p>
            </section>
          );
        })}
        <div className="text-center pt-2 text-xs text-slate-500 dark:text-zinc-400">
          Direct legal &amp; copyright contact:{' '}
          <a
            href="mailto:azizme12345@gmail.com"
            className="text-[#4F46E5] dark:text-[#818CF8] underline font-mono"
          >
            azizme12345@gmail.com
          </a>
        </div>
      </div>
    </div>
  );
}
