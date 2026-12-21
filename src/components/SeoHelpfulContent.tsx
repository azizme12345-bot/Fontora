export function SeoHelpfulContent() {
  return (
    <div className="fontora-seo-content fontora-card p-7 sm:p-10 mt-8 space-y-8">
      {/* About Section - Compact Bilingual */}
      <div className="space-y-3">
        <h2 className="text-xl sm:text-2xl font-bold text-[#0A2540] dark:text-slate-100 tracking-tight">
          About Fontora &amp; Multilingual Typography / فونٹورا اور ٹائپوگرافی کا تعارف
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          <p>
            Fontora is a curated typography platform built for graphic designers, digital publishers, and web creators. Delivering a responsive <strong>Modern Font Preview</strong> engine, a high-fidelity <strong>Unicode Font Toolkit</strong>, and a dynamic <strong>Text Customizer</strong>, Fontora enables instant ligature and weight testing for Urdu Nastaleeq, Arabic, Hindi, English, and Roman Urdu fonts before direct one-click downloading.
          </p>
          <p className="rtl text-right" dir="rtl">
            فونٹورا گرافک ڈیزائنرز، پبلشرز اور ڈیجیٹل تخلیق کاروں کے لیے ایک جدید ٹائپوگرافی پلیٹ فارم ہے۔ یہاں آپ <strong>ٹائپوگرافی پریویو</strong>، طاقتور <strong>یونیکوڈ فونٹ ٹول کٹ</strong> اور <strong>ٹیکسٹ کسٹمائزر</strong> کے ذریعے اردو، عربی، ہندی، انگریزی اور رومن اردو فونٹس کو ڈاؤن لوڈ کرنے سے پہلے براہِ راست ٹیسٹ کر سکتے ہیں۔
          </p>
        </div>
      </div>

      {/* Script Quick-Reference Comparison Table */}
      <div className="border-t border-slate-200/80 dark:border-[#1B3552] pt-6 space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-[#0A2540] dark:text-slate-100">
          Multilingual Script Quick-Reference Guide
        </h3>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          Each writing system uses distinct baseline mechanics, line-height minimums, and OpenType shaping features. Use this reference before embedding fonts on your website or exporting print artwork.
        </p>
        <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-[#1B3552]">
          <table className="w-full text-left text-xs sm:text-sm border-collapse">
            <thead>
              <tr className="bg-[#F7F9FC] dark:bg-[#08192B] text-[#0A2540] dark:text-white border-b border-slate-200 dark:border-[#1B3552]">
                <th className="px-4 py-3 font-bold whitespace-nowrap">Script</th>
                <th className="px-4 py-3 font-bold whitespace-nowrap">Direction</th>
                <th className="px-4 py-3 font-bold whitespace-nowrap">Line Height</th>
                <th className="px-4 py-3 font-bold whitespace-nowrap">Best Use Cases</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-[#1B3552] bg-white dark:bg-[#0B1E33]">
              <tr className="text-slate-600 dark:text-slate-300">
                <td className="px-4 py-3 font-semibold text-[#0A2540] dark:text-slate-100">Urdu Nastaleeq</td>
                <td className="px-4 py-3">RTL (dir=&quot;rtl&quot;)</td>
                <td className="px-4 py-3">2.0 – 2.5</td>
                <td className="px-4 py-3">Poetry, quotes, headlines, posters, literary books</td>
              </tr>
              <tr className="text-slate-600 dark:text-slate-300">
                <td className="px-4 py-3 font-semibold text-[#0A2540] dark:text-slate-100">Urdu / Arabic Naskh</td>
                <td className="px-4 py-3">RTL (dir=&quot;rtl&quot;)</td>
                <td className="px-4 py-3">1.7 – 2.0</td>
                <td className="px-4 py-3">News portals, mobile UIs, body articles, Quranic text</td>
              </tr>
              <tr className="text-slate-600 dark:text-slate-300">
                <td className="px-4 py-3 font-semibold text-[#0A2540] dark:text-slate-100">Hindi Devanagari</td>
                <td className="px-4 py-3">LTR (lang=&quot;hi&quot;)</td>
                <td className="px-4 py-3">1.55 – 1.75</td>
                <td className="px-4 py-3">Educational sites, posters, bilingual interfaces</td>
              </tr>
              <tr className="text-slate-600 dark:text-slate-300">
                <td className="px-4 py-3 font-semibold text-[#0A2540] dark:text-slate-100">English (Latin)</td>
                <td className="px-4 py-3">LTR (lang=&quot;en&quot;)</td>
                <td className="px-4 py-3">1.4 – 1.6</td>
                <td className="px-4 py-3">SaaS products, editorial blogs, code docs, branding</td>
              </tr>
              <tr className="text-slate-600 dark:text-slate-300">
                <td className="px-4 py-3 font-semibold text-[#0A2540] dark:text-slate-100">Roman Urdu</td>
                <td className="px-4 py-3">LTR (lang=&quot;en&quot;)</td>
                <td className="px-4 py-3">1.35 – 1.55</td>
                <td className="px-4 py-3">YouTube thumbnails, Instagram Reels, social quotes</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* How to Use Section */}
      <div className="border-t border-slate-200/80 dark:border-[#1B3552] pt-6 space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-[#0A2540] dark:text-slate-100">
          How to Use / استعمال کا طریقہ
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs sm:text-sm">
          <div className="bg-[#F7F9FC] dark:bg-[#08192B] p-4 rounded-lg border border-slate-200/80 dark:border-[#1B3552]">
            <span className="font-bold text-[#0070F3] dark:text-[#60A5FA] block mb-1">1. Browse &amp; Filter</span>
            <p className="text-slate-600 dark:text-slate-300">Select Urdu, Arabic, Hindi, English, or Roman Urdu categories and inspect license badges before choosing a font.</p>
          </div>
          <div className="bg-[#F7F9FC] dark:bg-[#08192B] p-4 rounded-lg border border-slate-200/80 dark:border-[#1B3552]">
            <span className="font-bold text-[#0070F3] dark:text-[#60A5FA] block mb-1">2. Live Preview &amp; CSS</span>
            <p className="text-slate-600 dark:text-slate-300">Type real sentences, adjust font size, verify RTL/LTR shaping, and copy ready-to-use CSS @font-face rules in one click.</p>
          </div>
          <div className="bg-[#F7F9FC] dark:bg-[#08192B] p-4 rounded-lg border border-slate-200/80 dark:border-[#1B3552]">
            <span className="font-bold text-[#0070F3] dark:text-[#60A5FA] block mb-1">3. Install on Any Device</span>
            <p className="text-slate-600 dark:text-slate-300">Download TTF/OTF files for Windows, macOS, Adobe Photoshop, PixelLab, CapCut, or Procreate with zero sign-up required.</p>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="border-t border-slate-200/80 dark:border-[#1B3552] pt-6 space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-[#0A2540] dark:text-slate-100">
          Frequently Asked Questions (FAQ) / اکثر پوچھے گئے سوالات
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className="bg-[#F7F9FC] dark:bg-[#08192B] p-4 rounded-lg border border-slate-200/80 dark:border-[#1B3552]">
            <h4 className="font-bold text-[#0A2540] dark:text-slate-100 mb-1">1. Commercial Use License?</h4>
            <p className="text-slate-600 dark:text-slate-300 text-xs leading-relaxed">
              Fonts cataloged under the SIL Open Font License (OFL) or Apache 2.0 are free for personal, client, and commercial projects, including websites and monetized videos.
            </p>
          </div>
          <div className="bg-[#F7F9FC] dark:bg-[#08192B] p-4 rounded-lg border border-slate-200/80 dark:border-[#1B3552]">
            <h4 className="font-bold text-[#0A2540] dark:text-slate-100 mb-1">2. Unicode Font Toolkit Accuracy?</h4>
            <p className="text-slate-600 dark:text-slate-300 text-xs leading-relaxed">
              Our preview engine handles UTF-8 encoding and native browser OpenType shaping so ligatures remain joined cleanly across Windows, macOS, iOS, and Android.
            </p>
          </div>
          <div className="bg-[#F7F9FC] dark:bg-[#08192B] p-4 rounded-lg border border-slate-200/80 dark:border-[#1B3552]">
            <h4 className="font-bold text-[#0A2540] dark:text-slate-100 mb-1">3. Adobe &amp; Office Compatibility?</h4>
            <p className="text-slate-600 dark:text-slate-300 text-xs leading-relaxed">
              Downloaded TTF/OTF fonts work natively in Photoshop, Premiere Pro, InDesign, and Word. For Urdu and Arabic, enable the Middle Eastern / World-Ready text engine in preferences.
            </p>
          </div>
          <div className="bg-[#F7F9FC] dark:bg-[#08192B] p-4 rounded-lg border border-slate-200/80 dark:border-[#1B3552]">
            <h4 className="font-bold text-[#0A2540] dark:text-slate-100 mb-1">4. Registration or Account Needed?</h4>
            <p className="text-slate-600 dark:text-slate-300 text-xs leading-relaxed">
              No account or personal data is required. Saved font bookmarks and dark/light theme preferences stay stored locally on your device via browser localStorage.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
