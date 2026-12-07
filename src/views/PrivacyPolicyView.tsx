import { Lock, ShieldCheck, Database, EyeOff, FileText, CheckCircle2 } from 'lucide-react';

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
          At Fontora, we are committed to providing a clean, safe, and transparent font discovery experience with zero unnecessary data collection.
        </p>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Last Updated: November 2026 • Effective Worldwide
        </p>
      </div>

      {/* Policy Content Sections */}
      <div className="space-y-6 text-slate-600 dark:text-slate-300 leading-relaxed">
        <div className="fontora-card p-8 space-y-4">
          <div className="flex items-center gap-3 text-[#0A2540] dark:text-white">
            <div className="w-10 h-10 rounded-lg bg-[#F7F9FC] dark:bg-[#08192B] text-[#0070F3] dark:text-[#60A5FA] border border-slate-200 dark:border-[#1B3552] flex items-center justify-center">
              <EyeOff className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold">1. Zero Account Registration</h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Fontora does not require user accounts, email addresses, passwords, phone numbers, or billing information. You can freely search, preview, customize, and download all available fonts without creating an account or providing sensitive personal information.
          </p>
        </div>

        <div className="fontora-card p-8 space-y-4">
          <div className="flex items-center gap-3 text-[#0A2540] dark:text-white">
            <div className="w-10 h-10 rounded-lg bg-[#F7F9FC] dark:bg-[#08192B] text-[#0070F3] dark:text-[#60A5FA] border border-slate-200 dark:border-[#1B3552] flex items-center justify-center">
              <Database className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold">2. Local Storage Usage</h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            To provide a seamless typography experience, Fontora stores certain non-personal preferences locally on your device using browser <code className="bg-[#F7F9FC] dark:bg-[#08192B] dark:text-slate-200 px-1.5 py-0.5 rounded text-xs font-mono">localStorage</code>:
          </p>
          <ul className="list-disc pl-5 space-y-2 text-sm text-slate-600 dark:text-slate-300">
            <li><strong className="text-[#0A2540] dark:text-slate-100">Favorites Collection:</strong> Identifiers of the fonts you bookmark for quick access.</li>
            <li><strong className="text-[#0A2540] dark:text-slate-100">Tester Settings:</strong> Custom preview text strings and slider preferences during testing.</li>
          </ul>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            This data never leaves your browser and is never uploaded to any remote server or third-party database. You can clear this data at any time via your browser settings.
          </p>
        </div>

        <div className="fontora-card p-8 space-y-4">
          <div className="flex items-center gap-3 text-[#0A2540] dark:text-white">
            <div className="w-10 h-10 rounded-lg bg-[#F7F9FC] dark:bg-[#08192B] text-[#0070F3] dark:text-[#60A5FA] border border-slate-200 dark:border-[#1B3552] flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold">3. Cookies and Analytics</h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            We do not use invasive third-party cross-site tracking cookies. Standard server access logs (including IP address, browser user-agent, and requested file path) may be retained temporarily by our hosting infrastructure solely to ensure network security, defend against DDoS attacks, and monitor uptime.
          </p>
        </div>

        <div className="fontora-card p-8 space-y-4">
          <div className="flex items-center gap-3 text-[#0A2540] dark:text-white">
            <div className="w-10 h-10 rounded-lg bg-[#F7F9FC] dark:bg-[#08192B] text-[#0070F3] dark:text-[#60A5FA] border border-slate-200 dark:border-[#1B3552] flex items-center justify-center">
              <FileText className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold">4. Third-Party CDNs &amp; Assets</h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Font files and web-font stylesheets are served through reputable, high-speed public content delivery networks (Google Fonts and jsDelivr). When your browser loads a font preview or downloads a font file, your browser connects directly to these CDN providers under their respective standard terms.
          </p>
        </div>

        <div className="fontora-card p-8 space-y-4">
          <div className="flex items-center gap-3 text-[#0A2540] dark:text-white">
            <div className="w-10 h-10 rounded-lg bg-[#F7F9FC] dark:bg-[#08192B] text-[#0070F3] dark:text-[#60A5FA] border border-slate-200 dark:border-[#1B3552] flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold">5. Children's Online Privacy Protection</h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Fontora is an open educational and creative tool for typography discovery. We do not knowingly collect personal identifiable information from children or adults alike.
          </p>
        </div>

        <div className="fontora-card p-8 space-y-4">
          <div className="flex items-center gap-3 text-[#0A2540] dark:text-white">
            <div className="w-10 h-10 rounded-lg bg-[#F7F9FC] dark:bg-[#08192B] text-[#0070F3] dark:text-[#60A5FA] border border-slate-200 dark:border-[#1B3552] flex items-center justify-center">
              <Lock className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold">6. Advertising</h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Fontora does not currently show third-party advertisements. If we add advertising in the future, this policy will be updated before any ads are shown. It will explain which advertising providers are used, which cookies they set, and how you can control them. For example, you can manage ad personalization at https://adssettings.google.com and opt out of third-party ad cookies at https://www.aboutads.info/choices/.
          </p>
        </div>
      </div>
    </div>
  );
}
