import { Lock, ShieldCheck, Database, EyeOff, FileText, CheckCircle2, Globe } from 'lucide-react';

export function PrivacyPolicyView() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Header */}
      <div className="text-center space-y-3 border-b border-slate-200 dark:border-[#1B3552] pb-8">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#0070F3] dark:text-[#60A5FA]">
          Security &amp; Transparency
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0A2540] dark:text-white tracking-tight">
          Privacy Policy
        </h1>
        <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          At Fontora, accessible from https://fontora-ten.vercel.app/, protecting visitor privacy is a core priority. This Privacy Policy outlines the types of information handled on our platform and complies with standard web and Google AdSense disclosures.
        </p>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Last Updated: December 2026 • Effective Worldwide
        </p>
      </div>

      {/* Policy Content Sections */}
      <div className="space-y-6 text-slate-600 dark:text-slate-300 leading-relaxed">
        <section className="fontora-card p-8 space-y-4">
          <div className="flex items-center gap-3 text-[#0A2540] dark:text-white">
            <div className="w-10 h-10 rounded-lg bg-[#F7F9FC] dark:bg-[#08192B] text-[#0070F3] dark:text-[#60A5FA] border border-slate-200 dark:border-[#1B3552] flex items-center justify-center">
              <EyeOff className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold">1. Information We Collect &amp; Zero Account Policy</h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Fontora does not require user registration, passwords, billing details, or user accounts to browse, preview, or download fonts. If you contact us directly via our Contact Us page or email (<span className="font-mono text-xs">azizme12345@gmail.com</span>), we receive only the name, email address, and message details you voluntarily provide to respond to your request.
          </p>
        </section>

        <section className="fontora-card p-8 space-y-4">
          <div className="flex items-center gap-3 text-[#0A2540] dark:text-white">
            <div className="w-10 h-10 rounded-lg bg-[#F7F9FC] dark:bg-[#08192B] text-[#0070F3] dark:text-[#60A5FA] border border-slate-200 dark:border-[#1B3552] flex items-center justify-center">
              <Database className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold">2. Browser Local Storage &amp; Log Files</h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            To preserve your saved font bookmarks and theme preferences without requiring user accounts, Fontora uses browser <code className="bg-[#F7F9FC] dark:bg-[#08192B] dark:text-slate-200 px-1.5 py-0.5 rounded text-xs font-mono">localStorage</code> strictly on your own device:
          </p>
          <ul className="list-disc pl-5 space-y-2 text-sm text-slate-600 dark:text-slate-300">
            <li><strong className="text-[#0A2540] dark:text-slate-100">Favorites Collection:</strong> Font IDs you save locally for quick access.</li>
            <li><strong className="text-[#0A2540] dark:text-slate-100">Display Preferences:</strong> Light/dark theme choice and tester preview strings.</li>
            <li><strong className="text-[#0A2540] dark:text-slate-100">Standard Log Files:</strong> Like most websites, our hosting provider records standard server log details (IP address, browser type, ISP, date/time stamp, and referring pages) for security, performance, and abuse prevention.</li>
          </ul>
        </section>

        <section className="fontora-card p-8 space-y-4">
          <div className="flex items-center gap-3 text-[#0A2540] dark:text-white">
            <div className="w-10 h-10 rounded-lg bg-[#F7F9FC] dark:bg-[#08192B] text-[#0070F3] dark:text-[#60A5FA] border border-slate-200 dark:border-[#1B3552] flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold">3. Google AdSense &amp; DoubleClick DART Cookies</h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Fontora uses Google AdSense to help support free font discovery and hosting operations. Third-party vendors, including Google, use cookies to serve advertisements based on a visitor&apos;s prior visits to Fontora and other websites on the Internet.
          </p>
          <ul className="list-disc pl-5 space-y-2 text-sm text-slate-600 dark:text-slate-300">
            <li>Google&apos;s use of advertising cookies (including the DoubleClick DART cookie) enables Google and its partners to serve ads to visitors based on their visits to this site and/or other websites across the Internet.</li>
            <li>Visitors may opt out of personalized advertising by visiting <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className="text-[#0070F3] dark:text-[#60A5FA] underline">Google Ads Settings</a>.</li>
            <li>Alternatively, visitors can opt out of a third-party vendor&apos;s use of cookies for personalized advertising by visiting <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer" className="text-[#0070F3] dark:text-[#60A5FA] underline">www.aboutads.info/choices</a>.</li>
          </ul>
        </section>

        <section className="fontora-card p-8 space-y-4">
          <div className="flex items-center gap-3 text-[#0A2540] dark:text-white">
            <div className="w-10 h-10 rounded-lg bg-[#F7F9FC] dark:bg-[#08192B] text-[#0070F3] dark:text-[#60A5FA] border border-slate-200 dark:border-[#1B3552] flex items-center justify-center">
              <FileText className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold">4. Third-Party CDNs &amp; External Privacy Policies</h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Fontora&apos;s Privacy Policy does not apply to other advertisers, font repositories, or public CDNs (such as Google Fonts and jsDelivr) used to deliver webfont stylesheets and downloadable files. We advise you to consult the respective Privacy Policies of these third-party services for more detailed information regarding their practices and opt-out instructions.
          </p>
        </section>

        <section className="fontora-card p-8 space-y-4">
          <div className="flex items-center gap-3 text-[#0A2540] dark:text-white">
            <div className="w-10 h-10 rounded-lg bg-[#F7F9FC] dark:bg-[#08192B] text-[#0070F3] dark:text-[#60A5FA] border border-slate-200 dark:border-[#1B3552] flex items-center justify-center">
              <Globe className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold">5. GDPR &amp; CCPA Privacy Rights</h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Depending on your region (including the EEA under GDPR or California under CCPA), you have the right to request access to, correction of, or deletion of any personal information you have shared with us via email, and to manage or withdraw cookie consent through your browser settings or Google Ads Settings.
          </p>
        </section>

        <section className="fontora-card p-8 space-y-4">
          <div className="flex items-center gap-3 text-[#0A2540] dark:text-white">
            <div className="w-10 h-10 rounded-lg bg-[#F7F9FC] dark:bg-[#08192B] text-[#0070F3] dark:text-[#60A5FA] border border-slate-200 dark:border-[#1B3552] flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold">6. Children&apos;s Information &amp; Consent</h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Fontora does not knowingly collect any Personal Identifiable Information from children under the age of 13. By using our website, you hereby consent to our Privacy Policy and agree to its Terms of Service. For any privacy questions, contact <span className="font-mono text-xs">azizme12345@gmail.com</span>.
          </p>
        </section>
      </div>
    </div>
  );
}
