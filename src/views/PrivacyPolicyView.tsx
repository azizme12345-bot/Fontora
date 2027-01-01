import {
  ShieldCheck,
  Database,
  EyeOff,
  FileText,
  Globe,
  Lock,
  Users,
  Mail,
} from 'lucide-react';

export function PrivacyPolicyView() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Header */}
      <div className="text-center space-y-3 border-b border-slate-200 dark:border-[#27272A] pb-8">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#4F46E5] dark:text-[#818CF8]">
          Privacy &amp; Transparency
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#18181B] dark:text-white tracking-tight">
          Privacy Policy
        </h1>
        <p className="text-slate-600 dark:text-zinc-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          This Privacy Policy explains how Fontora (accessible at{' '}
          <a
            href="https://fontora-ten.vercel.app/"
            className="text-[#4F46E5] dark:text-[#818CF8] underline"
          >
            https://fontora-ten.vercel.app/
          </a>
          ) handles information when you browse, preview, or download fonts.
        </p>
        <p className="text-xs text-slate-500 dark:text-zinc-400">
          Last Updated: December 31, 2026
        </p>
      </div>

      {/* Policy Content Sections */}
      <div className="space-y-6 text-slate-600 dark:text-zinc-300 leading-relaxed">
        <section className="fontora-card p-8 space-y-4">
          <div className="flex items-center gap-3 text-[#18181B] dark:text-white">
            <div className="w-10 h-10 rounded-lg bg-[#FAFAFA] dark:bg-[#18181B] text-[#4F46E5] dark:text-[#818CF8] border border-slate-200 dark:border-[#27272A] flex items-center justify-center">
              <EyeOff className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold">1. Information We Collect</h2>
          </div>
          <p className="text-sm sm:text-base">
            Fontora does not require accounts, registration, passwords, or payment information. We do not operate a backend database of user profiles.
          </p>
          <ul className="list-disc pl-5 space-y-2 text-sm">
            <li>
              <strong className="text-[#18181B] dark:text-zinc-100">Direct Contact Emails:</strong>{' '}
              If you email us directly at{' '}
              <a
                href="mailto:azizme12345@gmail.com"
                className="text-[#4F46E5] dark:text-[#818CF8] underline font-mono text-xs"
              >
                azizme12345@gmail.com
              </a>
              , we receive only the name, email address, and message content you choose to send so we can reply to your inquiry.
            </li>
            <li>
              <strong className="text-[#18181B] dark:text-zinc-100">Technical &amp; Server Log Data:</strong>{' '}
              When you visit Fontora, our hosting provider (Vercel) may automatically log standard request data such as IP address, browser type and version, operating system, referring URL, requested page path, and timestamps for security, troubleshooting, and abuse prevention.
            </li>
          </ul>
        </section>

        <section className="fontora-card p-8 space-y-4">
          <div className="flex items-center gap-3 text-[#18181B] dark:text-white">
            <div className="w-10 h-10 rounded-lg bg-[#FAFAFA] dark:bg-[#18181B] text-[#4F46E5] dark:text-[#818CF8] border border-slate-200 dark:border-[#27272A] flex items-center justify-center">
              <Database className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold">2. Browser Local Storage</h2>
          </div>
          <p className="text-sm sm:text-base">
            To save simple preferences without requiring an account, Fontora stores data locally inside your own browser using{' '}
            <code className="bg-[#FAFAFA] dark:bg-[#18181B] dark:text-zinc-200 px-1.5 py-0.5 rounded text-xs font-mono">
              localStorage
            </code>
            . This data stays on your device and is not transmitted to a Fontora server:
          </p>
          <ul className="list-disc pl-5 space-y-2 text-sm">
            <li>
              <strong className="text-[#18181B] dark:text-zinc-100">Saved Favorites:</strong> Font IDs you bookmark locally.
            </li>
            <li>
              <strong className="text-[#18181B] dark:text-zinc-100">Display Preferences:</strong> Your light or dark theme selection.
            </li>
            <li>
              <strong className="text-[#18181B] dark:text-zinc-100">Notice Dismissal:</strong> Whether you closed the informational privacy notice banner.
            </li>
          </ul>
          <p className="text-sm">
            You can clear this stored data at any time through your browser&apos;s site data or history settings.
          </p>
        </section>

        <section className="fontora-card p-8 space-y-4">
          <div className="flex items-center gap-3 text-[#18181B] dark:text-white">
            <div className="w-10 h-10 rounded-lg bg-[#FAFAFA] dark:bg-[#18181B] text-[#4F46E5] dark:text-[#818CF8] border border-slate-200 dark:border-[#27272A] flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold">3. Google AdSense, Cookies &amp; Advertising Vendors</h2>
          </div>
          <p className="text-sm sm:text-base">
            Fontora integrates Google AdSense (<code className="font-mono text-xs">ca-pub-8156133961234793</code>) to support free access to the site. Third-party vendors, including Google, use cookies, web beacons, IP addresses, or similar technologies to serve ads based on a user&apos;s prior visits to this website or other websites, measure ad performance, and help prevent fraud.
          </p>
          <ul className="list-disc pl-5 space-y-2 text-sm">
            <li>
              Google&apos;s use of advertising cookies enables Google and its partners to serve ads to visitors based on their visit to Fontora and/or other sites on the Internet.
            </li>
            <li>
              Learn how Google uses advertising technologies:{' '}
              <a
                href="https://policies.google.com/technologies/ads"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#4F46E5] dark:text-[#818CF8] underline"
              >
                Google Advertising Technologies
              </a>
              .
            </li>
            <li>
              Learn how Google uses information from sites or apps that use its services:{' '}
              <a
                href="https://policies.google.com/technologies/partner-sites"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#4F46E5] dark:text-[#818CF8] underline"
              >
                How Google uses data on partner sites
              </a>
              .
            </li>
            <li>
              Review Google&apos;s general privacy practices:{' '}
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#4F46E5] dark:text-[#818CF8] underline"
              >
                Google Privacy Policy
              </a>
              .
            </li>
            <li>
              Manage or turn off personalized Google ads:{' '}
              <a
                href="https://adssettings.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#4F46E5] dark:text-[#818CF8] underline"
              >
                Google Ads Settings
              </a>
              .
            </li>
            <li>
              Opt out of some third-party vendors&apos; cookies for personalized advertising:{' '}
              <a
                href="https://www.aboutads.info/choices/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#4F46E5] dark:text-[#818CF8] underline"
              >
                aboutads.info/choices
              </a>
              {' '}(US) or{' '}
              <a
                href="https://www.youronlinechoices.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#4F46E5] dark:text-[#818CF8] underline"
              >
                youronlinechoices.com
              </a>
              {' '}(Europe).
            </li>
          </ul>
        </section>

        <section className="fontora-card p-8 space-y-4">
          <div className="flex items-center gap-3 text-[#18181B] dark:text-white">
            <div className="w-10 h-10 rounded-lg bg-[#FAFAFA] dark:bg-[#18181B] text-[#4F46E5] dark:text-[#818CF8] border border-slate-200 dark:border-[#27272A] flex items-center justify-center">
              <FileText className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold">4. Third-Party Font &amp; Hosting Services</h2>
          </div>
          <p className="text-sm sm:text-base">
            When you preview or download fonts, your browser connects directly to third-party content delivery networks (such as Google Fonts and jsDelivr). These external providers receive standard request metadata (including your IP address and browser user-agent) and process it under their own privacy policies. Fontora does not control the privacy practices of external websites or CDNs.
          </p>
        </section>

        <section className="fontora-card p-8 space-y-4">
          <div className="flex items-center gap-3 text-[#18181B] dark:text-white">
            <div className="w-10 h-10 rounded-lg bg-[#FAFAFA] dark:bg-[#18181B] text-[#4F46E5] dark:text-[#818CF8] border border-slate-200 dark:border-[#27272A] flex items-center justify-center">
              <Globe className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold">5. Privacy Rights (EEA/UK/Switzerland &amp; US States)</h2>
          </div>
          <p className="text-sm sm:text-base">
            Depending on where you live, you may have rights under applicable privacy laws such as the GDPR (EEA/UK/Switzerland) or US state privacy laws (including California&apos;s CCPA/CPRA, Virginia, Colorado, and similar statutes). These rights may include requesting access to, correction of, or deletion of personal information you voluntarily sent to us by email, and opting out of personalized advertising.
          </p>
          <p className="text-sm">
            For personalized advertising consent in the EEA, UK, Switzerland, and applicable US states, consent choices are controlled through Google-certified Consent Management / Privacy &amp; Messaging tools configured by the publisher in Google AdSense (when active) and via the ad opt-out links above. Fontora&apos;s on-page privacy banner is an informational notice only and does not replace a Google-certified CMP.
          </p>
        </section>

        <section className="fontora-card p-8 space-y-4">
          <div className="flex items-center gap-3 text-[#18181B] dark:text-white">
            <div className="w-10 h-10 rounded-lg bg-[#FAFAFA] dark:bg-[#18181B] text-[#4F46E5] dark:text-[#818CF8] border border-slate-200 dark:border-[#27272A] flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold">6. Children&apos;s Privacy</h2>
          </div>
          <p className="text-sm sm:text-base">
            Fontora is not directed at children under 13, and we do not knowingly collect personal information from children. If you believe a child has emailed us personal information, please contact us so we can delete it promptly.
          </p>
        </section>

        <section className="fontora-card p-8 space-y-4">
          <div className="flex items-center gap-3 text-[#18181B] dark:text-white">
            <div className="w-10 h-10 rounded-lg bg-[#FAFAFA] dark:bg-[#18181B] text-[#4F46E5] dark:text-[#818CF8] border border-slate-200 dark:border-[#27272A] flex items-center justify-center">
              <Lock className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold">7. Data Retention &amp; Security</h2>
          </div>
          <p className="text-sm sm:text-base">
            Browser preferences stored in <code className="font-mono text-xs">localStorage</code> remain on your device until you clear your browser data. Emails sent to our support inbox are kept only as long as needed to respond to your request or maintain necessary correspondence records. While Fontora uses HTTPS transport encryption via Vercel, no method of Internet transmission or storage is completely risk-free.
          </p>
        </section>

        <section className="fontora-card p-8 space-y-4">
          <div className="flex items-center gap-3 text-[#18181B] dark:text-white">
            <div className="w-10 h-10 rounded-lg bg-[#FAFAFA] dark:bg-[#18181B] text-[#4F46E5] dark:text-[#818CF8] border border-slate-200 dark:border-[#27272A] flex items-center justify-center">
              <Mail className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold">8. Contact &amp; Policy Updates</h2>
          </div>
          <p className="text-sm sm:text-base">
            We may update this Privacy Policy periodically to reflect changes to the site or applicable laws. Any updates will appear on this page with a revised &ldquo;Last Updated&rdquo; date. For questions or privacy requests, email{' '}
            <a
              href="mailto:azizme12345@gmail.com"
              className="text-[#4F46E5] dark:text-[#818CF8] underline font-mono text-xs"
            >
              azizme12345@gmail.com
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
