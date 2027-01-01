export interface GuideSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  codeSnippet?: {
    label: string;
    language: string;
    code: string;
  };
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface TypographyGuide {
  slug: string;
  title: string;
  shortTitle: string;
  metaDescription: string;
  category: 'Urdu' | 'Arabic' | 'Hindi' | 'English' | 'Roman Urdu' | 'Web Typography' | 'Licensing' | 'Tutorials';
  readTime: string;
  publishedDate: string;
  updatedDate: string;
  author: string;
  excerpt: string;
  relatedRoutes: { label: string; route: string }[];
  relatedFontSlugs: string[];
  sections: GuideSection[];
  faq: { question: string; answer: string }[];
}

export const TYPOGRAPHY_GUIDES: TypographyGuide[] = [
  {
    slug: 'urdu-nastaleeq-vs-naskh',
    title: 'Urdu Nastaleeq vs. Naskh: Complete Selection & Readability Guide',
    shortTitle: 'Urdu Nastaleeq vs. Naskh',
    metaDescription:
      'Learn the practical differences between Urdu Nastaleeq and Naskh fonts, including baseline flow, line-height CSS values, screen legibility, and best use cases.',
    category: 'Urdu',
    readTime: '6 min read',
    publishedDate: '2026-12-01',
    updatedDate: '2026-12-20',
    author: 'Fontora Editorial Team',
    excerpt:
      'Choosing between cascading Nastaleeq calligraphy and structured horizontal Naskh can make or break an Urdu website, poetry graphic, or mobile interface.',
    relatedRoutes: [
      { label: 'Explore Urdu Fonts', route: 'urdu-fonts' },
      { label: 'CSS RTL Web Guide', route: 'guides/css-font-face-rtl-web-performance' },
    ],
    relatedFontSlugs: ['gulzar-nastaleeq', 'noto-naskh-arabic', 'jameel-noori-nastaleeq'],
    sections: [
      {
        id: 'visual-structure',
        heading: 'How Nastaleeq and Naskh Differ in Structure',
        paragraphs: [
          'Every Urdu designer eventually faces the same choice: set text in traditional Nastaleeq or switch to clean Naskh. Although both scripts share the Perso-Arabic alphabet, they behave very differently on paper and digital screens. Nastaleeq flows downward diagonally from right to left, nesting letter clusters closely together with expressive reed-pen strokes. That organic cascade is deeply familiar to South Asian readers of newspapers, poetry anthologies, and literary magazines.',
          'Naskh, by contrast, anchors letters along a consistent horizontal baseline. Individual characters remain open, counters are larger, and diacritics (aerab) sit predictably above or below the line. Because every line occupies nearly the same vertical height, Naskh adapts effortlessly to user interfaces, navigation menus, form labels, long-form mobile articles, and mixed Urdu-English documents.',
        ],
        table: {
          headers: ['Feature', 'Nastaleeq', 'Naskh'],
          rows: [
            ['Baseline Direction', 'Sloping diagonal cascade', 'Straight horizontal baseline'],
            ['Ideal Reading Size', '18px – 24px (body) / 32px+ (titles)', '15px – 18px (body) / 26px+ (titles)'],
            ['Recommended Line Height', '2.0 – 2.5', '1.7 – 2.0'],
            ['Typical File Size', '1.5 MB – 12 MB (many ligatures)', '200 KB – 2 MB (compact shaping)'],
            ['Best Medium', 'Poetry, posters, headlines, books', 'Apps, menus, blogs, tables, bilingual UI'],
          ],
        },
      },
      {
        id: 'readability-web-mobile',
        heading: 'Readability, Performance & Mobile Rendering',
        paragraphs: [
          'On desktop screens or printed broadsheets, Nastaleeq reads naturally and delivers unmistakable cultural authenticity. On small smartphone viewports, however, heavy Nastaleeq webfonts carry large OpenType lookup tables (GSUB/GPOS) containing thousands of contextual ligatures. Loading a 10 MB desktop TTF over cellular data stalls rendering and causes visible layout shifts.',
          'When publishing Urdu content on the web, evaluate two priorities: emotional tone and page speed. For hero titles, quotes, and literary passages, modern web-optimized Nastaleeq options like Gulzar or Noto Nastaliq Urdu render smoothly with font-display: swap. For dense paragraphs, comment threads, buttons, and sidebar navigation, Naskh loads faster and prevents tall vertical gaps between lines.',
        ],
        bullets: [
          'Keep letter-spacing strictly at 0 for both Nastaleeq and Naskh; positive tracking disconnects cursive joins.',
          'Set dir="rtl" and lang="ur" on Urdu containers so browsers select authentic Urdu glyph shapes instead of Arabic fallbacks.',
          'Test real sentences containing tall ascenders and descending letters like ye, noon ghunna, and jim to prevent clipped line boxes.',
          'Avoid pairing overly tight line-height (such as 1.2 or 1.4) with Nastaleeq, as consecutive lines will overlap vertically.',
        ],
      },
      {
        id: 'practical-css',
        heading: 'Recommended CSS Configuration for Urdu Projects',
        paragraphs: [
          'Whether you are building an Urdu news portal, a poetry archive, or a bilingual e-commerce store, apply separate typography rules for Nastaleeq display blocks and Naskh reading copy. The snippet below provides balanced defaults tested across Chromium, Safari, and Firefox.',
        ],
        codeSnippet: {
          label: 'Urdu Nastaleeq vs. Naskh CSS',
          language: 'css',
          code: `.urdu-display {
  font-family: "Noto Nastaliq Urdu", "Gulzar", serif;
  direction: rtl;
  text-align: right;
  font-size: clamp(1.5rem, 3vw, 2.5rem);
  line-height: 2.35;
  letter-spacing: 0;
}

.urdu-body {
  font-family: "Noto Sans Arabic", system-ui, sans-serif;
  direction: rtl;
  text-align: right;
  font-size: 1.0625rem;
  line-height: 1.85;
  letter-spacing: 0;
}`,
        },
      },
    ],
    faq: [
      {
        question: 'Which Urdu font style is better for YouTube thumbnails and posters?',
        answer:
          'Nastaleeq usually performs better on thumbnails, reels, and printed posters because its expressive diagonal weight grabs attention immediately at large display sizes.',
      },
      {
        question: 'Why do letters break apart in some Urdu graphic apps?',
        answer:
          'Older editors without a Middle Eastern / South Asian text shaping engine cannot process OpenType cursive joins. Enable the World-Ready Composer in Adobe apps or import Unicode TTF files into modern editors like PixelLab or Canva.',
      },
    ],
  },
  {
    slug: 'how-to-install-multilingual-fonts',
    title: 'How to Install Custom Urdu, Arabic & Hindi Fonts on Every Device',
    shortTitle: 'Install Fonts on All Devices',
    metaDescription:
      'Step-by-step instructions to install custom TTF and OTF Urdu, Arabic, and Hindi fonts on Windows 10/11, macOS, Android (PixelLab & CapCut), iOS, and Adobe apps.',
    category: 'Tutorials',
    readTime: '7 min read',
    publishedDate: '2026-12-03',
    updatedDate: '2026-12-20',
    author: 'Fontora Editorial Team',
    excerpt:
      'A practical troubleshooting guide for installing downloaded TTF and OTF font packages on desktops, smartphones, and video editors without broken ligatures.',
    relatedRoutes: [
      { label: 'Browse All Fonts', route: 'fonts' },
      { label: 'Roman Urdu Social Guide', route: 'guides/roman-urdu-social-media-typography' },
    ],
    relatedFontSlugs: ['gulzar-nastaleeq', 'amiri-arabic', 'noto-sans-devanagari'],
    sections: [
      {
        id: 'windows-macos',
        heading: 'Installing Fonts on Windows 10/11 and macOS',
        paragraphs: [
          'Most fonts distributed on Fontora arrive in standard TrueType (TTF) or OpenType (OTF) format. If a downloaded file is compressed inside a ZIP archive, always extract it first before attempting installation—Windows and macOS cannot register font tables inside an unextracted archive.',
          'Once extracted, install system-wide rather than per-user when working inside shared creative suites. On Windows 10 or 11, right-click the .ttf or .otf file and select "Install for all users" so applications like Microsoft Word, Adobe Photoshop, Premiere Pro, and InDesign detect the new family immediately after a restart. On macOS, double-click the font file to launch Apple Font Book, preview the sample glyphs, and click "Install".',
        ],
        bullets: [
          'Windows check: Open Settings > Personalization > Fonts to confirm the installed family name and weights appear.',
          'macOS check: Use Font Book > Validate File if a legacy community font fails to show up in Figma or Keynote.',
          'Restart open editors: Desktop apps cache system font lists at launch, so close and reopen Photoshop, Word, or CapCut Desktop after installing.',
        ],
      },
      {
        id: 'android-ios-mobile',
        heading: 'Using Custom Fonts on Android (PixelLab, CapCut & InShot) and iOS',
        paragraphs: [
          'Mobile content creators rely heavily on custom Urdu, Arabic, and Devanagari typography for Reels, Shorts, and WhatsApp graphics. On Android, graphic and video apps each maintain a local "Custom Fonts" importer rather than reading a single global OS folder.',
          'After downloading a .ttf file into your Android Downloads folder, open PixelLab, select a text layer, navigate to Fonts > My Fonts, and tap the "+" folder icon to select the downloaded font file. In CapCut Mobile, select Text > Font > Add Font (+) and browse to the .ttf file. InShot follows the same pattern inside its Text editor.',
          'On iPhone and iPad, install free font manager apps such as iFont or use built-in font import inside Procreate and Phonto. Always keep your downloaded .ttf files organized in the Files app under "On My iPhone > Fonts" so they can be quickly re-imported when switching editors.',
        ],
      },
      {
        id: 'fixing-broken-ligatures',
        heading: 'Fixing Disconnected Urdu, Arabic, and Devanagari Text in Adobe Apps',
        paragraphs: [
          'The single most common complaint after installing an Urdu, Arabic, or Hindi font is seeing isolated, reversed letters (for example, right-to-left characters appearing left-to-right). The font file itself is rarely broken—instead, the editor is using its default Latin-only text engine.',
        ],
        table: {
          headers: ['Application', 'Setting to Change', 'Exact Path'],
          rows: [
            ['Adobe Photoshop', 'Middle Eastern & South Asian Engine', 'Edit > Preferences > Type > World-Ready Layout'],
            ['Adobe Illustrator', 'Middle Eastern Composer', 'Preferences > Type > Show Indic Options'],
            ['Adobe Premiere Pro', 'South Asian & Middle Eastern', 'Preferences > Graphics > Text Engine'],
            ['Microsoft Word', 'RTL Reading Direction', 'Home > Paragraph > Right-to-Left Text Direction'],
          ],
        },
      },
    ],
    faq: [
      {
        question: 'Should I choose TTF or OTF when both formats are available?',
        answer:
          'TTF works reliably on older Android editors, Windows systems, and Word. OTF can carry richer PostScript curves and advanced OpenType features, making it ideal for Adobe print workflows.',
      },
      {
        question: 'Why does my font show a different name inside PixelLab or Photoshop?',
        answer:
          'Applications read the internal OpenType "Font Family Name" table inside the binary file rather than the filename on disk. For example, a file named arabic-modern.ttf may appear as Cairo inside the font picker.',
      },
    ],
  },
  {
    slug: 'css-font-face-rtl-web-performance',
    title: 'Web Typography Guide: Embedding RTL Urdu & Arabic Fonts with CSS @font-face',
    shortTitle: 'CSS @font-face & RTL Guide',
    metaDescription:
      'Production CSS @font-face patterns for Urdu, Arabic, and Hindi webfonts covering font-display swap, unicode-range subsetting, preloading, and RTL directionality.',
    category: 'Web Typography',
    readTime: '6 min read',
    publishedDate: '2026-12-06',
    updatedDate: '2026-12-20',
    author: 'Fontora Editorial Team',
    excerpt:
      'Deliver crisp multilingual typography on the web without hurting Core Web Vitals, Largest Contentful Paint (LCP), or Cumulative Layout Shift (CLS).',
    relatedRoutes: [
      { label: 'Explore Arabic Fonts', route: 'arabic-fonts' },
      { label: 'Explore English Fonts', route: 'english-fonts' },
    ],
    relatedFontSlugs: ['cairo-modern-arabic', 'gulzar-nastaleeq', 'roboto-sans'],
    sections: [
      {
        id: 'font-face-basics',
        heading: 'Clean Self-Hosted @font-face Declaration',
        paragraphs: [
          'Self-hosting fonts in WOFF2 format (or TTF fallback when WOFF2 is unavailable) eliminates extra third-party DNS handshakes and gives you full control over caching headers. Always include font-display: swap so visitors can read your text immediately with a system fallback while the custom typeface finishes downloading.',
          'Whenever possible, match your fallback font metrics using size-adjust or similar line-height so the layout does not jump when the custom webfont swaps in. This protects Cumulative Layout Shift (CLS) on mobile connections.',
        ],
        codeSnippet: {
          label: 'Production @font-face & RTL Utility Class',
          language: 'css',
          code: `@font-face {
  font-family: 'Cairo Custom';
  src: url('/fonts/cairo-regular.woff2') format('woff2'),
       url('/fonts/cairo-regular.ttf') format('truetype');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
  unicode-range: U+0600-06FF, U+0750-077F, U+08A0-08FF;
}

.rtl-article {
  font-family: 'Cairo Custom', 'Noto Sans Arabic', system-ui, sans-serif;
  direction: rtl;
  text-align: start;
  unicode-bidi: plaintext;
  line-height: 1.85;
}`,
        },
      },
      {
        id: 'unicode-bidi-mixed',
        heading: 'Handling Mixed English, Numbers & RTL Copy',
        paragraphs: [
          'Multilingual sites often mix Urdu or Arabic explanations with English product names, URLs, or CSS code blocks. Without proper bidi isolation, punctuation marks like periods, colons, and parentheses jump to the wrong side of the sentence.',
          'Use logical CSS properties (margin-inline-start, padding-inline-end, text-align: start) instead of hardcoded left/right values. Wrap inline English brand names or numbers inside <bdi> tags or <span dir="ltr"> so sentence order stays completely readable in every browser.',
        ],
        bullets: [
          'Prefer text-align: start over text-align: right so bilingual components flip cleanly with the dir attribute.',
          'Always wrap code blocks (<pre> and <code>) with dir="ltr" on RTL documentation pages.',
          'Use unicode-range subsetting so English-only pages never download Arabic or Devanagari font binaries.',
        ],
      },
      {
        id: 'performance-checklist',
        heading: 'Core Web Vitals Checklist for Multilingual Sites',
        paragraphs: [
          'Multilingual font assets are often larger than Latin-only webfonts. Keeping page weight disciplined ensures fast rendering for visitors on mid-range mobile hardware and slower regional networks.',
        ],
        table: {
          headers: ['Optimization', 'Why It Matters', 'Target'],
          rows: [
            ['Format Conversion', 'WOFF2 compresses 30–50% smaller than raw TTF', 'Serve WOFF2 first'],
            ['Font Weights Loaded', 'Every extra weight adds a separate network request', 'Max 2–3 weights per page'],
            ['Preload Critical Font', 'Starts downloading above-the-fold heading font early', 'Only 1 preload link'],
            ['Caching Headers', 'Prevents repeat downloads on subsequent page views', 'max-age=31536000, immutable'],
          ],
        },
      },
      {
        id: 'variable-font-loading',
        heading: 'Using Variable Fonts vs. Static Weights on Multilingual Sites',
        paragraphs: [
          'Modern Google Fonts releases such as Roboto, Open Sans, Noto Sans Arabic, and Noto Naskh Arabic ship as variable TTF/WOFF2 files. One variable file carries an entire continuous range of weights (for example 400 through 700), avoiding four separate network handshakes when your layout combines Regular paragraphs, Medium UI tabs, SemiBold cards, and Bold headings.',
          'The trade-off is file weight when a variable font covers multiple scripts or optical size axes. Before shipping a variable asset to mobile audiences on 3G or 4G networks, inspect the actual byte size in browser DevTools and subset to only the character ranges your page renders.',
        ],
        bullets: [
          'Declare explicit font-weight: 100 900 inside @font-face when loading a variable weight font so browsers never synthesize faux bold strokes.',
          'Combine preconnect links for external font hosts with font-display: swap to shorten connection latency without blocking text paint.',
          'Test line-wrapping with real Urdu, Arabic, and Hindi headlines because fallback system fonts often have different widths than custom webfonts.',
        ],
      },
    ],
    faq: [
      {
        question: 'Why does font-display: swap help SEO and Core Web Vitals?',
        answer:
          'Without swap, browsers may hide text for up to 3 seconds waiting for the font file, hurting First Contentful Paint (FCP) and user bounce rates.',
      },
      {
        question: 'Should I preload every font on my website?',
        answer:
          'No. Over-preloading competes with hero images and CSS stylesheets for bandwidth. Preload only the single most visible above-the-fold typeface.',
      },
      {
        question: 'Why do English words inside an Urdu paragraph sometimes jump to the wrong side?',
        answer:
          'The Unicode Bidirectional Algorithm relies on surrounding strong characters for neutral punctuation. Wrapping embedded Latin names, numbers, or URLs inside <bdi> or <span dir="ltr"> anchors them cleanly in reading order.',
      },
    ],
  },
  {
    slug: 'bilingual-font-pairing-guide',
    title: 'Bilingual Font Pairing Guide: Combining Urdu, Arabic & Hindi with English',
    shortTitle: 'Bilingual Font Pairing Guide',
    metaDescription:
      'Practical principles and ready-to-use font pairing recipes for mixing Urdu Nastaleeq, Arabic Naskh, and Hindi Devanagari with modern English typefaces.',
    category: 'English',
    readTime: '5 min read',
    publishedDate: '2026-12-09',
    updatedDate: '2026-12-20',
    author: 'Fontora Editorial Team',
    excerpt:
      'Learn how to match x-height, stroke contrast, and visual density when displaying two scripts side by side in apps, books, and brand campaigns.',
    relatedRoutes: [
      { label: 'Explore Categories', route: 'categories' },
      { label: 'Explore English Fonts', route: 'english-fonts' },
    ],
    relatedFontSlugs: ['playfair-display-eng', 'poppins-sans', 'cairo-modern-arabic'],
    sections: [
      {
        id: 'pairing-principles',
        heading: 'Three Core Rules for Harmonious Bilingual Pairing',
        paragraphs: [
          'When mixing Urdu, Arabic, or Hindi with English on the same screen, optical size rarely matches out of the box. A 16px English sans-serif often looks physically taller than a 16px Nastaleeq or Arabic line because non-Latin scripts pack ascenders, descenders, and diacritics inside the same em-square.',
          'Rather than choosing identical numeric sizes, balance perceived weight and visual rhythm. First, pair expressive calligraphic headlines with calm, neutral supporting text. Second, align stroke contrast—high-contrast serifs like Playfair Display echo classical Amiri or Gulzar, while geometric sans-serifs like Poppins or Inter sit naturally beside Cairo or Rajdhani. Third, adjust the non-Latin font size up by roughly 10% to 25% so both scripts read with equal visual authority.',
        ],
      },
      {
        id: 'tested-recipes',
        heading: 'Tested Multilingual Pairing Combinations',
        paragraphs: [
          'Use these battle-tested combinations as starting points for editorial websites, wedding stationery, corporate decks, and bilingual product UIs.',
        ],
        table: {
          headers: ['Primary Script Font', 'English Companion', 'Best Fit Project'],
          rows: [
            ['Gulzar / Jameel Noori (Urdu)', 'Playfair Display or Lora', 'Poetry books, wedding invites, cultural magazines'],
            ['Noto Sans Arabic (Urdu/Arabic)', 'Inter or Plus Jakarta Sans', 'News portals, SaaS dashboards, mobile apps'],
            ['Amiri Quranic (Arabic)', 'Cinzel or Playfair Display', 'Islamic publications, academic journals, posters'],
            ['Cairo Modern (Arabic)', 'Poppins or Space Grotesk', 'Modern brand identity, landing pages, tech decks'],
            ['Noto Sans Devanagari (Hindi)', 'Inter or Poppins', 'Government portals, e-commerce, educational apps'],
          ],
        },
      },
      {
        id: 'optical-sizing-css',
        heading: 'CSS Pattern for Balanced Bilingual Buttons & Badges',
        paragraphs: [
          'If your navbar or buttons display both English and Urdu/Arabic labels side by side, use flex centering with explicit line-height tuning so the text never feels vertically shifted.',
        ],
        codeSnippet: {
          label: 'Optical Balancing Helper',
          language: 'css',
          code: `.bilingual-label {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
}

.bilingual-label .en {
  font-family: 'Inter', system-ui, sans-serif;
  font-size: 0.9375rem;
  line-height: 1.4;
}

.bilingual-label .ur {
  font-family: 'Noto Sans Arabic', serif;
  font-size: 1.0625rem;
  line-height: 1.65;
  direction: rtl;
}`,
        },
      },
      {
        id: 'common-pairing-mistakes',
        heading: 'Common Bilingual Pairing Mistakes to Avoid',
        paragraphs: [
          'Even strong individual fonts clash when combined without checking baseline rhythm, density, and stroke weight. The quickest way to spot a mismatch is to place a bilingual headline next to a two-line paragraph inside a real mobile frame at 375px width and look for uneven darkness or cramped spacing.',
          'Avoid pairing two expressive display faces together—for instance, putting a decorative brush English script directly beside ornate Diwani Arabic. When both scripts compete for attention, scanning speed drops sharply. Let one typeface establish cultural voice while the companion stays calm, open, and readable.',
        ],
        bullets: [
          'Never force English uppercase ALL-CAPS tracking onto adjacent Urdu or Arabic words; keep tracking at 0 on connected scripts.',
          'Verify numerals: decide consistently whether your project uses Western digits (0–9) or Eastern Arabic-Indic digits (٠–٩) across headings and tables.',
          'Test bold weights side by side—some Arabic sans fonts appear heavier at weight 700 than their Latin companion at the same numeric weight.',
        ],
      },
    ],
    faq: [
      {
        question: 'Why does Urdu text look smaller than English at the exact same pixel size?',
        answer:
          'Urdu fonts reserve vertical space inside their em-box for stacked diagonal ligatures and diacritic dots, leaving smaller core letter bodies compared to Latin fonts.',
      },
      {
        question: 'Can I pair a serif English heading with a sans-serif Urdu or Arabic body?',
        answer:
          'Yes. Contrast works well as long as stroke energy feels intentional—for example, Playfair Display or Lora headings above clean Noto Naskh Arabic or Almarai reading copy.',
      },
    ],
  },
  {
    slug: 'font-licensing-guide-ofl-apache',
    title: 'Understanding Font Licenses: SIL OFL 1.1, Apache 2.0 & Commercial Rules',
    shortTitle: 'Font Licensing Guide',
    metaDescription:
      'A plain-English breakdown of SIL Open Font License 1.1, Apache 2.0, Ubuntu Font License, and freeware community fonts so you stay legally safe in commercial design.',
    category: 'Licensing',
    readTime: '5 min read',
    publishedDate: '2026-12-11',
    updatedDate: '2026-12-20',
    author: 'Fontora Editorial Team',
    excerpt:
      'Know exactly what you can and cannot do with downloaded fonts across client logos, YouTube monetization, printed books, apps, and web embedding.',
    relatedRoutes: [
      { label: 'About Fontora Standards', route: 'about' },
      { label: 'Terms of Service', route: 'terms' },
    ],
    relatedFontSlugs: ['poppins-sans', 'amiri-arabic', 'fira-code-mono'],
    sections: [
      {
        id: 'why-licenses-matter',
        heading: 'Why Checking a Font License Matters Before Publishing',
        paragraphs: [
          'Finding a font available for free download does not automatically mean it carries unlimited commercial rights. Typefaces are software files protected by copyright law, and every license specifies whether you may embed the font on a website, bundle it inside a mobile app, print it on merchandise, or use it in paid client branding.',
          'Before committing a typeface to a commercial project, always inspect its official license string. Most open-source libraries—including Google Fonts releases—use permissive licenses that encourage widespread creative and commercial use while prohibiting one specific action: reselling the standalone font file itself.',
        ],
      },
      {
        id: 'license-comparison',
        heading: 'Common Font Licenses Compared',
        paragraphs: [
          'The table below summarizes the practical rights granted by the licenses most frequently seen across multilingual font directories.',
        ],
        table: {
          headers: ['License Type', 'Commercial Projects', 'Web / App Embedding', 'Reselling Raw Font File'],
          rows: [
            ['SIL Open Font License 1.1 (OFL)', 'Allowed', 'Allowed', 'Not allowed standalone'],
            ['Apache License 2.0', 'Allowed', 'Allowed', 'Follow notice attribution'],
            ['Ubuntu Font License', 'Allowed', 'Allowed', 'Not allowed under same name'],
            ['Freeware / Community License', 'Verify designer terms', 'Verify designer terms', 'Not allowed'],
            ['Personal Use Only', 'Not allowed', 'Requires paid license', 'Not allowed'],
          ],
        },
      },
      {
        id: 'safe-workflow',
        heading: 'Practical Checklist for Designers and Agencies',
        paragraphs: [
          'Keep a simple license note inside every client handoff folder so your team never runs into unexpected licensing claims months after a campaign launches.',
        ],
        bullets: [
          'Save the original OFL.txt or LICENSE.txt file alongside downloaded fonts in your project repository.',
          'Prefer SIL OFL 1.1 or Apache 2.0 fonts for SaaS apps, YouTube channels, and print-on-demand merchandise.',
          'For community Nastaleeq or custom calligraphy fonts, double-check the foundry or author notice before commercial redistribution.',
          'Never rename and re-upload someone else’s unmodified font file as your own creation.',
        ],
      },
      {
        id: 'verifying-license-before-launch',
        heading: 'How to Verify a Font’s Real Upstream License',
        paragraphs: [
          'Never rely solely on a third-party blog post or directory badge when launching a commercial brand, app, or printed book. Download or inspect the original OFL.txt, LICENSE.txt, or UFL.txt notice hosted in the font designer’s or Google Fonts repository so you confirm Reserved Font Names (RFN) and exact attribution obligations.',
          'When a catalog entry uses a proprietary or community font name—such as traditional desktop Urdu Nastaleeq packages—check whether the license permits web embedding (@font-face) and server redistribution. Many older freeware downloads permit personal desktop printing while restricting commercial app bundling or re-hosting.',
        ],
      },
    ],
    faq: [
      {
        question: 'Can I use SIL OFL fonts in client logos and monetized YouTube videos?',
        answer:
          'Yes. The SIL Open Font License 1.1 explicitly allows using the font in logos, print products, commercial websites, and monetized video graphics without royalty fees.',
      },
      {
        question: 'Do I have to credit the font designer inside my poster or thumbnail?',
        answer:
          'No visible credit is required on finished artwork or video frames under SIL OFL 1.1, though retaining the license file when bundling the font binary inside software is required.',
      },
      {
        question: 'What is a Reserved Font Name (RFN) in SIL OFL 1.1?',
        answer:
          'If you modify an OFL font file (for example, adding glyphs or creating a subsetted derivative), you may not distribute your modified version under a Reserved Font Name declared by the original author.',
      },
    ],
  },
  {
    slug: 'arabic-calligraphy-styles-guide',
    title: 'Arabic Script Styles Explained: Naskh, Kufi, Thuluth & Modern Geometric Sans',
    shortTitle: 'Arabic Calligraphy Styles',
    metaDescription:
      'Discover the defining visual traits and ideal design applications of Arabic Naskh, Quranic vocalized scripts, Kufi, Diwani, and modern geometric Arabic typefaces.',
    category: 'Arabic',
    readTime: '6 min read',
    publishedDate: '2026-12-13',
    updatedDate: '2026-12-20',
    author: 'Fontora Editorial Team',
    excerpt:
      'Match your Arabic project with the right calligraphic tradition—from classical manuscript readability to bold architectural Kufi headlines.',
    relatedRoutes: [
      { label: 'Explore Arabic Fonts', route: 'arabic-fonts' },
      { label: 'Bilingual Pairing Guide', route: 'guides/bilingual-font-pairing-guide' },
    ],
    relatedFontSlugs: ['amiri-arabic', 'cairo-modern-arabic', 'reem-kufi'],
    sections: [
      {
        id: 'major-arabic-styles',
        heading: 'Major Arabic Script Families and Their Character',
        paragraphs: [
          'Arabic typography spans more than a thousand years of calligraphic refinement, and choosing the wrong style can immediately clash with your subject matter. Formal Quranic editions, modern fintech apps, and wedding invitations each call for distinct letter proportions, diacritic clearance, and stroke contrast.',
          'Naskh remains the universal benchmark for clarity. Developed for copying books and scholarly texts, its crisp horizontal rhythm and clear letter dots make it suitable for both printed Qurans and modern digital articles. Kufi is among the earliest geometric Arabic styles, defined by angular vertical stems, straight baselines, and architectural presence—ideal for logos, museum signage, and striking editorial titles.',
        ],
        table: {
          headers: ['Arabic Style', 'Visual Traits', 'Best Design Contexts'],
          rows: [
            ['Naskh / Quranic', 'Balanced curves, full harakat vocalization support', 'Books, Quranic verses, news, educational portals'],
            ['Modern Geometric Sans', 'Minimal stroke contrast, uniform open counters', 'Mobile apps, dashboards, e-commerce, UI buttons'],
            ['Kufi / Square Kufi', 'Architectural geometry, angular terminals', 'Logos, exhibition titles, branding, signage'],
            ['Diwani / Ruqaa', 'Swift diagonal strokes or sweeping curved ligatures', 'Certificates, invitations, poetry cards, headers'],
          ],
        },
      },
      {
        id: 'harakat-diacritics',
        heading: 'Checking Harakat (Vowel Marks) & Ligature Support',
        paragraphs: [
          'If your Arabic publication includes vocalization marks (fatha, kasra, damma, shadda, sukun), test a fully vocalized verse before finalizing your font choice. Some modern display typefaces omit mark-to-base and mark-to-mark OpenType anchor points (mark/mkmk), causing vowel signs to collide awkwardly with letters or dots.',
          'Typefaces built on scholarly standards—such as Amiri and Scheherazade New—carefully position stacked marks so Quranic passages, poetry, and language-learning cards remain effortless to read.',
        ],
      },
      {
        id: 'arabic-web-choosing',
        heading: 'Matching Arabic Font Choices to Screen Context',
        paragraphs: [
          'For modern websites, news apps, and e-commerce product pages, geometric sans families such as Cairo, Tajawal, Almarai, and Noto Kufi Arabic stay legible at 14px–16px UI sizes without awkward line heights. For expressive display titles, posters, or cultural campaigns, Aref Ruqaa, Reem Kufi, Changa, and Lemonada deliver instant personality while remaining open-source and web-ready.',
          'Before finalizing any Arabic webfont, preview mixed sentences containing Arabic words, English brand names, percentages, and punctuation marks. Also confirm that kashida stretching is only applied sparingly in headlines—overusing tatweel can distort mobile line wrapping.',
        ],
        bullets: [
          'Always declare dir="rtl" and lang="ar" on Arabic sections so browsers select proper Arabic presentation forms.',
          'Set line-height around 1.75–1.95 for vocalized Naskh text with stacked harakat, and 1.55–1.7 for unvocalized modern sans copy.',
          'Keep letter-spacing strictly at 0 so adjacent Arabic characters never detach from their cursive baseline.',
        ],
      },
    ],
    faq: [
      {
        question: 'Which Arabic font works best for modern bilingual websites?',
        answer:
          'Modern geometric Arabic sans-serifs like Cairo, Tajawal, Almarai, and Noto Sans Arabic pair cleanly with Latin UI fonts such as Inter and Poppins while maintaining sharp legibility at small sizes.',
      },
      {
        question: 'What is the difference between Kufi and Ruqaa?',
        answer:
          'Kufi is built on structured vertical and horizontal geometry suited for bold logos and headlines, while Ruqaa mirrors quick classical handwriting with gentle diagonal baselines ideal for invitations and short quotes.',
      },
    ],
  },
  {
    slug: 'hindi-devanagari-typography-guide',
    title: 'Devanagari & Hindi Typography Essentials: Shirorekha, Conjuncts & Spacing',
    shortTitle: 'Devanagari & Hindi Guide',
    metaDescription:
      'Master Hindi and Devanagari font selection by understanding the shirorekha top bar, conjunct ligatures (juktakshar), matra clearance, and web CSS styling.',
    category: 'Hindi',
    readTime: '5 min read',
    publishedDate: '2026-12-15',
    updatedDate: '2026-12-20',
    author: 'Fontora Editorial Team',
    excerpt:
      'Essential technical and aesthetic checks to ensure your Hindi websites, posters, and mobile apps render crisp conjuncts and balanced vowel signs.',
    relatedRoutes: [
      { label: 'Explore Hindi Fonts', route: 'hindi-fonts' },
      { label: 'Install Fonts Tutorial', route: 'guides/how-to-install-multilingual-fonts' },
    ],
    relatedFontSlugs: [
      'noto-sans-devanagari',
      'noto-serif-devanagari-classic',
      'kalam-casual-devanagari',
    ],
    sections: [
      {
        id: 'shirorekha-matras',
        heading: 'Designing Around the Shirorekha Headline Bar',
        paragraphs: [
          'The defining feature of Devanagari is the shirorekha—the horizontal bar running across the top of connected characters inside each word. Because vowel signs (matras) extend both above the shirorekha and below the main letter body, Devanagari needs noticeably more vertical breathing room than plain English text.',
          'When evaluating a Hindi typeface, avoid testing only simple words. Paste a sentence containing stacked conjuncts, half-forms, upper matras (e, ai, o, au, anusvara), and lower matras (u, oo, ri). If your font uses overly tight line-height, lower vowel curves from one line will collide with upper matras on the line below.',
        ],
        bullets: [
          'Use a minimum line-height of 1.55 to 1.75 for Hindi reading paragraphs.',
          'Keep letter-spacing at 0; adding tracking breaks the continuous shirorekha bar across words.',
          'Pair traditional Noto Serif Devanagari with editorial articles and clean Noto Sans Devanagari for UI buttons and apps.',
          'Use expressive display styles like Yatra One or Kalam sparingly for short headlines, quotes, or posters.',
        ],
      },
      {
        id: 'hindi-css',
        heading: 'Clean CSS Starter for Hindi Websites',
        paragraphs: [
          'Always declare lang="hi" on Hindi HTML sections so browsers and search engines apply proper Indic shaping and accessibility pronunciation rules.',
        ],
        codeSnippet: {
          label: 'Devanagari Web Typography CSS',
          language: 'css',
          code: `.hindi-content {
  font-family: "Noto Sans Devanagari", system-ui, sans-serif;
  font-size: 1.0625rem;
  line-height: 1.7;
  letter-spacing: 0;
  word-spacing: 0.02em;
}

.hindi-heading {
  font-family: "Noto Serif Devanagari", serif;
  line-height: 1.35;
  letter-spacing: 0;
}`,
        },
      },
      {
        id: 'testing-conjuncts',
        heading: 'Practical Devanagari Stress-Test Checklist',
        paragraphs: [
          'Many low-quality display fonts render isolated consonants accurately but fail when combining consonant clusters (conjuncts or juktakshar) with reph marks and nasal dots. Always inspect complex words like "प्रकृति", "अंतर्राष्ट्रीय", "स्वतंत्रता", and "शक्ति" before approving a font for print or production web UI.',
          'On mobile screens and thumbnails, choose open-counter sans-serifs like Noto Sans Devanagari or Poppins Devanagari for body text and labels, saving expressive brush or decorative fonts for short hero headlines of two to four words.',
        ],
        table: {
          headers: ['Use Case', 'Recommended Style', 'Line Height & Weight'],
          rows: [
            ['Websites & Apps', 'Humanist / Neutral Sans (Noto Sans Devanagari)', '1.65 – 1.75 / Regular & Medium'],
            ['Marketing & Posters', 'Geometric Sans (Poppins Devanagari)', '1.3 – 1.45 / SemiBold & Bold'],
            ['Books & Long Articles', 'Traditional Serif (Noto Serif Devanagari)', '1.65 – 1.8 / Regular'],
            ['Quotes & Casual Cards', 'Handwriting / Display (Kalam, Yatra One)', '1.45 – 1.6 / Regular & Bold'],
          ],
        },
      },
    ],
    faq: [
      {
        question: 'Why should letter-spacing stay at zero for Devanagari text?',
        answer:
          'Unlike English uppercase tracking, positive letter-spacing splits the continuous horizontal shirorekha bar connecting each Hindi word, disrupting natural reading flow.',
      },
      {
        question: 'Why do Hindi vowel marks sometimes get clipped inside buttons or cards?',
        answer:
          'Tight fixed heights combined with overflow: hidden chop off upper i/e/ai matras and lower u/oo marks. Use vertical padding instead of rigid fixed button heights.',
      },
    ],
  },
  {
    slug: 'roman-urdu-social-media-typography',
    title: 'Roman Urdu Typography for Social Media: Thumbnails, Reels & Mobile Clarity',
    shortTitle: 'Roman Urdu Social Guide',
    metaDescription:
      'Design high-converting Roman Urdu quotes, Instagram Reels captions, and YouTube thumbnails with bold hierarchy, safe mobile margins, and strong contrast.',
    category: 'Roman Urdu',
    readTime: '5 min read',
    publishedDate: '2026-12-18',
    updatedDate: '2026-12-20',
    author: 'Fontora Editorial Team',
    excerpt:
      'Roman Urdu dominates South Asian social feeds. Here is how to make short punchy captions readable on bright phone screens in under two seconds.',
    relatedRoutes: [
      { label: 'Explore Roman Urdu Fonts', route: 'roman-urdu-fonts' },
      { label: 'Explore Popular Fonts', route: 'popular-fonts' },
    ],
    relatedFontSlugs: ['poppins-sans', 'plus-jakarta-sans', 'playfair-display-eng'],
    sections: [
      {
        id: 'mobile-legibility',
        heading: 'Designing Roman Urdu for Small Smartphone Screens',
        paragraphs: [
          'Roman Urdu reads using Latin characters, yet viewers scan it differently than formal English paragraphs. Because spellings vary phonetically across creators ("bohot" vs. "bahut", "zaroor" vs. "zarur"), readers rely on crisp letter silhouettes and clear word spacing to understand a headline in under a second.',
          'Overly thin scripts, stretched condensed capitals, and heavy drop shadows blur together on compressed Instagram Reels and YouTube Shorts thumbnails. Stick to bold geometric sans-serifs or high-contrast editorial serifs with generous x-height and open counters.',
        ],
        table: {
          headers: ['Format', 'Ideal Font Style', 'Text Rule'],
          rows: [
            ['YouTube Thumbnails', 'ExtraBold / Black geometric sans', 'Max 3–5 words, high contrast outline or scrim'],
            ['Instagram Reels Captions', 'SemiBold sans-serif (Poppins / Inter)', 'Keep text inside center 70% safe zone'],
            ['Poetry Quote Cards', 'Editorial Serif (Playfair Display)', 'Center-aligned with generous line-height (1.45+)'],
            ['Story Polls & Stickers', 'Clean rounded / humanist sans', 'Minimum 4.5:1 contrast against photo background'],
          ],
        },
      },
      {
        id: 'hierarchy-formula',
        heading: 'Simple Two-Line Visual Hierarchy Formula',
        paragraphs: [
          'When crafting quote cards or video titles, combine one restrained setup phrase with one bold focal word. Pairing a regular-weight introduction line with a bold colored keyword immediately directs the viewer’s eye without cluttering the canvas.',
        ],
        bullets: [
          'Preview every design zoomed out to 25% on your phone to simulate how small it looks in a scrolling feed.',
          'Use subtle dark gradient scrims behind white text on photos instead of harsh neon borders.',
          'Limit every graphic to 2 font weights or 1 display + 1 neutral pairing for a clean, trustworthy aesthetic.',
        ],
      },
      {
        id: 'platform-safe-zones',
        heading: 'Safe Margins, Contrast & Export Tips for Reels and Thumbnails',
        paragraphs: [
          'Short-form vertical videos place UI buttons, profile names, captions, and audio tickers along the right edge and bottom quarter of the screen. Place Roman Urdu headlines inside the central visual window so nothing important gets obscured inside TikTok, Instagram Reels, or YouTube Shorts players.',
          'Export static quote cards as crisp PNG files rather than heavily compressed JPEGs when placing sharp high-contrast text over solid backgrounds. Compression halos blur thin horizontal serifs and make Roman Urdu phrases tiring to read during fast scrolling.',
        ],
        bullets: [
          'Maintain at least 12% side padding on portrait 9:16 cards so text never kisses smartphone screen edges.',
          'Stick to 3–6 words per slide on carousel graphics; split longer poetry couplets across multiple readable frames.',
          'When pairing Roman Urdu quotes with English hashtags or CTA text, use one consistent accent color rather than multiple neon hues.',
        ],
      },
    ],
    faq: [
      {
        question: 'Can I mix English and Roman Urdu words in the same headline?',
        answer:
          'Yes—because both use the Latin alphabet, mixing them feels natural. Use bold weight or accent color on the 1–2 most important emotional words for clear rhythm.',
      },
      {
        question: 'Which free fonts look sharpest on small Roman Urdu YouTube thumbnails?',
        answer:
          'Bold geometric and condensed sans-serifs like Montserrat, Oswald, League Spartan, Barlow Condensed, and Space Grotesk keep Roman Urdu letters unmistakable even on small mobile preview tiles.',
      },
    ],
  },
];

export function getGuideBySlug(slug: string): TypographyGuide | undefined {
  return TYPOGRAPHY_GUIDES.find((g) => g.slug === slug);
}
