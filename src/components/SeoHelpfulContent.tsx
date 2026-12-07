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

      {/* How to Use Section */}
      <div className="border-t border-slate-200/80 dark:border-[#1B3552] pt-6 space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-[#0A2540] dark:text-slate-100">
          How to Use / استعمال کا طریقہ
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs sm:text-sm">
          <div className="bg-[#F7F9FC] dark:bg-[#08192B] p-4 rounded-lg border border-slate-200/80 dark:border-[#1B3552]">
            <span className="font-bold text-[#0070F3] dark:text-[#60A5FA] block mb-1">1. Browse &amp; Filter</span>
            <p className="text-slate-600 dark:text-slate-300">Select Urdu, Arabic, Hindi, English, or Roman Urdu categories.</p>
          </div>
          <div className="bg-[#F7F9FC] dark:bg-[#08192B] p-4 rounded-lg border border-slate-200/80 dark:border-[#1B3552]">
            <span className="font-bold text-[#0070F3] dark:text-[#60A5FA] block mb-1">2. Live Preview</span>
            <p className="text-slate-600 dark:text-slate-300">Type custom text, adjust size, alignment, and review ligatures.</p>
          </div>
          <div className="bg-[#F7F9FC] dark:bg-[#08192B] p-4 rounded-lg border border-slate-200/80 dark:border-[#1B3552]">
            <span className="font-bold text-[#0070F3] dark:text-[#60A5FA] block mb-1">3. Direct Download</span>
            <p className="text-slate-600 dark:text-slate-300">Download TTF/OTF files with clean redirects and no wait times.</p>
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
            <p className="text-slate-600 dark:text-slate-300 text-xs">
              Fonts cataloged under the SIL Open Font License (OFL) or Apache 2.0 are free for personal and commercial projects.
            </p>
          </div>
          <div className="bg-[#F7F9FC] dark:bg-[#08192B] p-4 rounded-lg border border-slate-200/80 dark:border-[#1B3552]">
            <h4 className="font-bold text-[#0A2540] dark:text-slate-100 mb-1">2. Unicode Font Toolkit Accuracy?</h4>
            <p className="text-slate-600 dark:text-slate-300 text-xs">
              Our renderer handles full UTF-8 encoding without ligature fragmentation on Windows, macOS, iOS, and Android.
            </p>
          </div>
          <div className="bg-[#F7F9FC] dark:bg-[#08192B] p-4 rounded-lg border border-slate-200/80 dark:border-[#1B3552]">
            <h4 className="font-bold text-[#0A2540] dark:text-slate-100 mb-1">3. Adobe &amp; Office Compatibility?</h4>
            <p className="text-slate-600 dark:text-slate-300 text-xs">
              All downloaded TTF/OTF fonts install into system fonts and work natively in Photoshop, Premiere, InDesign, and Word.
            </p>
          </div>
          <div className="bg-[#F7F9FC] dark:bg-[#08192B] p-4 rounded-lg border border-slate-200/80 dark:border-[#1B3552]">
            <h4 className="font-bold text-[#0A2540] dark:text-slate-100 mb-1">4. Registration or Installation Needed?</h4>
            <p className="text-slate-600 dark:text-slate-300 text-xs">
              No registration or account is required. All interactive previews and font downloads are completely client-side.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
