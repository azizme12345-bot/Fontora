import { ShieldCheck, Lock, Copyright, CheckCircle2, Target } from 'lucide-react';

export function AboutView() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Header */}
      <div className="text-center space-y-3 border-b border-slate-200 dark:border-[#1B3552] pb-8">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#0070F3] dark:text-[#60A5FA]">
          About Fontora
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0A2540] dark:text-slate-100 tracking-tight">
          Multilingual Typography Platform
        </h1>
        <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          Fontora provides an accessible, interactive platform for previewing, testing, and downloading typefaces across Urdu, Arabic, Hindi, English, and Roman Urdu scripts.
        </p>
      </div>

      {/* Sections */}
      <div className="space-y-8 text-slate-600 dark:text-slate-300 leading-relaxed">
        {/* Mission */}
        <div className="fontora-card p-8 space-y-4">
          <div className="flex items-center gap-3 text-[#0A2540] dark:text-slate-100">
            <div className="w-10 h-10 rounded-lg bg-[#F7F9FC] dark:bg-[#08192B] text-[#0070F3] dark:text-[#60A5FA] border border-slate-200 dark:border-[#1B3552] flex items-center justify-center">
              <Target className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold">Platform Purpose</h2>
          </div>
          <p className="text-slate-600 dark:text-slate-300">
            Typography bridges culture, identity, and digital communication. While Latin typography benefits from extensive testing tools, South Asian and Middle Eastern scripts—including Nastaleeq, Naskh, and Devanagari—often lack unified, interactive web discovery. Fontora provides live multi-script text previewing, glyph testing, and font access.
          </p>
        </div>

        {/* Licensing Policy */}
        <div className="fontora-card p-8 space-y-4">
          <div className="flex items-center gap-3 text-[#0A2540] dark:text-slate-100">
            <div className="w-10 h-10 rounded-lg bg-[#F7F9FC] dark:bg-[#08192B] text-[#0070F3] dark:text-[#60A5FA] border border-slate-200 dark:border-[#1B3552] flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold">Font Licensing &amp; Usage Policy</h2>
          </div>
          <p className="text-slate-600 dark:text-slate-300">
            Fonts featured on Fontora originate from a variety of sources, including open-source repositories (such as the SIL Open Font License 1.1, Apache License 2.0, and Ubuntu Font License), educational projects, and community freeware releases.
          </p>
          <div className="bg-[#F7F9FC] dark:bg-[#08192B] rounded-lg p-5 border border-slate-200 dark:border-[#1B3552] space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#0070F3] dark:text-[#60A5FA] shrink-0 mt-0.5" />
              <span><strong className="text-[#0A2540] dark:text-slate-100">Open-Source Fonts:</strong> Free for personal and commercial usage according to their respective open licenses (e.g., SIL OFL, Apache 2.0).</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#0070F3] dark:text-[#60A5FA] shrink-0 mt-0.5" />
              <span><strong className="text-[#0A2540] dark:text-slate-100">Community &amp; Freeware Fonts:</strong> Released for free personal and general use. Commercial use policies may vary by designer or foundry. Users are advised to review the specific license indicated on each font page before commercial deployment.</span>
            </div>
          </div>
        </div>

        {/* Privacy Policy */}
        <div className="fontora-card p-8 space-y-4">
          <div className="flex items-center gap-3 text-[#0A2540] dark:text-slate-100">
            <div className="w-10 h-10 rounded-lg bg-[#F7F9FC] dark:bg-[#08192B] text-[#0070F3] dark:text-[#60A5FA] border border-slate-200 dark:border-[#1B3552] flex items-center justify-center">
              <Lock className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold">Privacy Policy &amp; Data Handling</h2>
          </div>
          <p className="text-slate-600 dark:text-slate-300">
            Fontora is designed to function with minimal data collection:
          </p>
          <ul className="list-disc pl-5 space-y-2 text-sm text-slate-600 dark:text-slate-300">
            <li><strong className="text-[#0A2540] dark:text-slate-100">No User Accounts:</strong> We do not require registration, login, email addresses, or passwords to preview or download fonts.</li>
            <li><strong className="text-[#0A2540] dark:text-slate-100">Client-Side Storage:</strong> Your favorited fonts and custom typography tester preferences are stored strictly inside your browser's local storage (<code className="bg-[#F7F9FC] dark:bg-[#08192B] px-1.5 py-0.5 rounded text-xs font-mono">localStorage</code>). This data remains on your device and is not transmitted to any external server.</li>
            <li><strong className="text-[#0A2540] dark:text-slate-100">No Tracking Cookies:</strong> Fontora does not deploy invasive cross-site tracking cookies. Server logs maintain standard, non-sensitive connection records for network security and uptime monitoring.</li>
          </ul>
        </div>

        {/* Copyright & Attributions */}
        <div className="fontora-card p-8 space-y-4">
          <div className="flex items-center gap-3 text-[#0A2540] dark:text-slate-100">
            <div className="w-10 h-10 rounded-lg bg-[#F7F9FC] dark:bg-[#08192B] text-[#0070F3] dark:text-[#60A5FA] border border-slate-200 dark:border-[#1B3552] flex items-center justify-center">
              <Copyright className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold">Copyright &amp; Designer Attributions</h2>
          </div>
          <p className="text-slate-600 dark:text-slate-300">
            All typefaces, logos, and trademarks remain the intellectual property of their respective creators, type designers, and foundries. If you are a copyright owner or font creator and have questions regarding attribution, licensing metadata, or would like a listing updated or removed, please open an inquiry via the project repository or contact the platform administrator.
          </p>
        </div>
      </div>
    </div>
  );
}
