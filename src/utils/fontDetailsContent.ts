import { Font } from '../data/fonts';

export interface FontTechnicalSpecs {
  scriptSystem: string;
  direction: string;
  unicodeRanges: string;
  encoding: string;
  shapingFeatures: string;
  licenseType: string;
  commercialUseNote: string;
}

export interface FontOverviewContent {
  backgroundParagraph: string;
  useCasesParagraph: string;
  primaryUseCases: string[];
}

export interface FontUsageGuidelines {
  designTips: string[];
  webPublishingTips: string[];
  recommendedLineHeight: string;
  recommendedBodySize: string;
  recommendedHeadingSize: string;
  cssSnippet: string;
}

export function getTechnicalSpecs(font: Font): FontTechnicalSpecs {
  const isOpenSource =
    font.license.toLowerCase().includes('sil open font license') ||
    font.license.toLowerCase().includes('apache') ||
    font.license.toLowerCase().includes('ubuntu');

  const licenseType = isOpenSource
    ? `${font.license} (Open-Source)`
    : font.license;

  const commercialUseNote = isOpenSource
    ? 'Permits personal, academic, and commercial use, including embedding in websites, print media, and digital applications under open-source terms.'
    : 'Provided for personal evaluation and general projects. Review the original designer or foundry license terms before commercial or trademark use.';

  switch (font.language) {
    case 'Urdu':
      return {
        scriptSystem: 'Perso-Arabic (Urdu Alphabet)',
        direction: 'Right-to-Left (RTL)',
        unicodeRanges: 'U+0600–U+06FF, U+0750–U+077F, U+FB50–U+FDFF',
        encoding: 'UTF-8 / Unicode Compliant',
        shapingFeatures:
          font.category === 'Nastaleeq'
            ? 'OpenType Contextual Ligatures (calt), Mark Positioning (mark), Cursive Attachment (curs)'
            : 'OpenType Arabic Shaping (init, medi, fina, isol), Contextual Ligatures',
        licenseType,
        commercialUseNote,
      };
    case 'Arabic':
      return {
        scriptSystem: 'Arabic Script',
        direction: 'Right-to-Left (RTL)',
        unicodeRanges: 'U+0600–U+06FF, U+08A0–U+08FF, U+FE70–U+FEFF',
        encoding: 'UTF-8 / Unicode Compliant',
        shapingFeatures:
          'OpenType Positional Forms (init, medi, fina, isol), Diacritic Mark Positioning (mark, mkmk), Ligatures (liga, rlig)',
        licenseType,
        commercialUseNote,
      };
    case 'Hindi':
      return {
        scriptSystem: 'Devanagari (Abugida)',
        direction: 'Left-to-Right (LTR)',
        unicodeRanges: 'U+0900–U+097F, U+A8E0–U+A8FF',
        encoding: 'UTF-8 / Unicode Compliant',
        shapingFeatures:
          'Indic OpenType Shaping (akhn, rphf, blwf, half, cjct), Conjunct Ligatures & Matra Positioning',
        licenseType,
        commercialUseNote,
      };
    case 'Roman Urdu':
      return {
        scriptSystem: 'Basic & Extended Latin',
        direction: 'Left-to-Right (LTR)',
        unicodeRanges: 'U+0020–U+007F, U+00A0–U+024F',
        encoding: 'UTF-8 / Unicode Compliant',
        shapingFeatures:
          'Kerning Pairs (kern), Standard Ligatures (liga), Proportional & Tabular Numerals',
        licenseType,
        commercialUseNote,
      };
    case 'English':
    default:
      return {
        scriptSystem: 'Basic & Extended Latin',
        direction: 'Left-to-Right (LTR)',
        unicodeRanges: 'U+0020–U+007F, U+00A0–U+024F, U+2000–U+206F',
        encoding: 'UTF-8 / Unicode Compliant',
        shapingFeatures:
          font.category === 'Monospace'
            ? 'Fixed-Width Character Metrics, Programming Ligatures (calt), Zero/O Distinction'
            : 'Kerning Pairs (kern), Standard Ligatures (liga), Hinting for Screen & Print',
        licenseType,
        commercialUseNote,
      };
  }
}

export function getOverviewContent(font: Font): FontOverviewContent {
  const tagList = font.tags.slice(0, 4).join(', ');
  const weightCount = font.weights.length;
  const weightSummary =
    weightCount > 1
      ? `Distributed with ${weightCount} weight styles (${font.weights.join(', ')}), it adapts well across headings and supporting copy.`
      : `Provided in the ${font.weights[0] || 'Regular'} weight, it focuses on consistent stroke balance and predictable layout rendering.`;

  let scriptContext = '';
  let primaryUseCases: string[] = [];

  if (font.language === 'Urdu') {
    if (font.category === 'Nastaleeq') {
      scriptContext = `${font.name} belongs to the ${font.category} tradition of Urdu typography, characterized by its flowing diagonal baseline, cascading word clusters, and calligraphic stroke modulation. Crafted by ${font.designer}, this ${font.fontFormat} typeface preserves traditional Perso-Arabic letterforms while functioning inside modern OpenType text engines.`;
      primaryUseCases = [
        'Urdu poetry books, ghazal collections, and literary journals',
        'Newspaper headlines, magazine mastheads, and editorial spreads',
        'Cultural posters, event banners, and YouTube thumbnail titles',
        'Digital publishing portals seeking authentic Nastaleeq proportions',
      ];
    } else if (font.category === 'Naskh') {
      scriptContext = `${font.name} follows the horizontal, structured proportions of the ${font.category} script style for Urdu. Developed by ${font.designer}, this ${font.fontFormat} typeface avoids excessive vertical stacking so lines of Urdu prose stay crisp, evenly spaced, and comfortable to scan across mobile screens, e-readers, and web interfaces.`;
      primaryUseCases = [
        'Long-form Urdu articles, blogs, and news websites',
        'Mobile app interfaces, navigation menus, and system labels',
        'Educational textbooks, academic papers, and legal documents',
        'Bilingual Urdu-English layouts requiring uniform line height',
      ];
    } else {
      scriptContext = `${font.name} represents the ${font.category} style within Urdu typography, created by ${font.designer} in ${font.fontFormat} format. Combining expressive glyph silhouettes with standard Unicode codepoints, it allows designers to render decorative Urdu compositions directly from keyboard input without manual vector tracing.`;
      primaryUseCases = [
        'Islamic greeting cards, Ramadan/Eid banners, and wedding invitations',
        'Book covers, architectural signage, and decorative titles',
        'Social media quote graphics and branded campaign visuals',
        'Logo exploration and display typography in desktop design tools',
      ];
    }
  } else if (font.language === 'Arabic') {
    if (font.category === 'Quranic' || font.category === 'Traditional Arabic') {
      scriptContext = `${font.name} is rooted in the classical ${font.category} heritage of Arabic typesetting. Designed by ${font.designer}, this ${font.fontFormat} font emphasizes balanced vocalization marks (harakat), clear distinction between similar consonantal dots, and faithful adherence to classical manuscript proportions.`;
      primaryUseCases = [
        'Quranic verses, tafsir publications, and religious educational books',
        'Classical Arabic literature, historical reprints, and academic texts',
        'Formal certificates, mosque plaques, and cultural exhibition signage',
        'High-resolution print layouts needing precise diacritic placement',
      ];
    } else if (font.category === 'Modern Arabic') {
      scriptContext = `${font.name} is a contemporary ${font.category} typeface created by ${font.designer}. Built for modern screens and clean visual grids, its ${font.fontFormat} outlines minimize visual clutter and harmonize smoothly alongside geometric Latin sans-serif fonts in bilingual digital products.`;
      primaryUseCases = [
        'Responsive Arabic web interfaces, dashboards, and mobile applications',
        'Corporate brand guidelines, fintech UI, and product packaging',
        'Presentation decks, infographics, and digital advertising banners',
        'Bilingual Arabic-English websites requiring matched x-height',
      ];
    } else {
      scriptContext = `${font.name} brings expressive ${font.category} styling to digital Arabic composition. Authored by ${font.designer} in ${font.fontFormat} format, it translates hand-drawn calligraphic rhythm into scalable outlines suitable for both print production and high-DPI displays.`;
      primaryUseCases = [
        'Poster headlines, event branding, and cultural festival identity',
        'Book titles, album artwork, and editorial feature openers',
        'Social media quote templates and video title cards',
        'Custom calligraphic compositions in Illustrator or Photoshop',
      ];
    }
  } else if (font.language === 'Hindi') {
    scriptContext = `${font.name} is a ${font.category} Devanagari typeface designed by ${font.designer} for Hindi and related Indic scripts. Delivered in ${font.fontFormat} format, it handles the horizontal headline bar (shirorekha), consonant conjuncts, and vowel matras cleanly so complex words remain readable at both display and body scales.`;
    primaryUseCases = [
      'Hindi news portals, literary blogs, and digital magazines',
      'Print posters, book interiors, and educational courseware',
      'Multilingual government, civic, and consumer web applications',
      'Advertising creatives, festival flyers, and social graphics',
    ];
  } else if (font.language === 'Roman Urdu') {
    scriptContext = `${font.name} is curated for ${font.category} Roman Urdu communication, engineered by ${font.designer} in ${font.fontFormat} format. Because Roman Urdu relies on Latin characters to express South Asian phonetics, clear letterforms, distinct spacing, and strong visual weight ensure short phrases remain immediately readable across mobile feeds.`;
    primaryUseCases = [
      'Instagram Reels captions, TikTok overlays, and YouTube thumbnails',
      'Roman Urdu poetry graphics, status cards, and meme templates',
      'Youth lifestyle branding, street-food signage, and promotional flyers',
      'Bilingual chat apps and social community web platforms',
    ];
  } else {
    if (font.category === 'Serif' || font.category === 'Slab Serif') {
      scriptContext = `${font.name} is an English ${font.category} typeface crafted by ${font.designer}. Packaged as a ${font.fontFormat} font, it draws on structured serif terminals and intentional stroke contrast to establish editorial authority, clear visual hierarchy, and comfortable reading rhythm in print and web layouts.`;
      primaryUseCases = [
        'Editorial articles, long-form essays, and book typography',
        'Luxury brand identity, magazine mastheads, and hero headlines',
        'Academic publications, formal invitations, and portfolio websites',
        'High-contrast display lockups paired with minimalist sans-serif text',
      ];
    } else if (font.category === 'Monospace') {
      scriptContext = `${font.name} is a fixed-width ${font.category} font designed by ${font.designer}. In ${font.fontFormat} format, every glyph occupies an identical horizontal advance width, making vertical code alignment, tabular numbers, and punctuation symbols effortless to distinguish during technical work.`;
      primaryUseCases = [
        'Code editors, IDEs, and terminal emulators',
        'Technical documentation, API references, and code snippets',
        'Financial data tables, analytics dashboards, and system logs',
        'Minimalist developer portfolios and engineering blogs',
      ];
    } else if (font.category === 'Handwriting') {
      scriptContext = `${font.name} is an organic ${font.category} typeface created by ${font.designer}. Delivered in ${font.fontFormat} format, it captures natural pen movement and relaxed rhythm to bring warmth and personal character to creative compositions.`;
      primaryUseCases = [
        'Wedding stationery, greeting cards, and personal signatures',
        'Lifestyle blogs, boutique packaging, and cafe menus',
        'Quote graphics, journal headings, and social media stories',
        'Accent callouts paired with clean neutral body fonts',
      ];
    } else {
      scriptContext = `${font.name} is an English ${font.category} typeface designed by ${font.designer}. Supplied in ${font.fontFormat} format, it prioritizes clean aperture geometry, predictable spacing, and reliable legibility across desktop monitors, mobile screens, and printed collateral.`;
      primaryUseCases = [
        'SaaS web interfaces, mobile applications, and design systems',
        'Marketing landing pages, product brochures, and pitch decks',
        'Display headlines, banners, and navigation typography',
        'Corporate communications and multilingual UI layouts',
      ];
    }
  }

  const useCasesParagraph = `${weightSummary} Commonly associated with ${tagList || font.category.toLowerCase()}, ${font.name} is well suited for designers looking for reliable ${font.language} ${font.category.toLowerCase()} rendering under the ${font.license} terms.`;

  return {
    backgroundParagraph: scriptContext,
    useCasesParagraph,
    primaryUseCases,
  };
}

export function getUsageGuidelines(font: Font): FontUsageGuidelines {
  const isRTL = font.language === 'Urdu' || font.language === 'Arabic';
  const primaryFamilyName =
    font.cssFontFamily.split(',')[0]?.replace(/['"]/g, '').trim() || font.name;

  const recommendedLineHeight =
    font.language === 'Urdu' && font.category === 'Nastaleeq'
      ? '2.0 – 2.4'
      : isRTL
      ? '1.7 – 2.1'
      : font.language === 'Hindi'
      ? '1.5 – 1.75'
      : '1.4 – 1.6';

  const recommendedBodySize =
    font.language === 'Urdu' && font.category === 'Nastaleeq'
      ? '18px – 22px (for clear diacritic and cluster readability)'
      : isRTL
      ? '16px – 20px'
      : '15px – 18px';

  const recommendedHeadingSize =
    font.category === 'Display' || font.category === 'Calligraphy' || font.category === 'Arabic Calligraphy'
      ? '32px – 64px'
      : '26px – 48px';

  const designTips: string[] = isRTL
    ? [
        `Set generous vertical spacing (line-height ${recommendedLineHeight}) so upper and lower diacritics or descending Urdu/Arabic strokes never clip.`,
        `Avoid artificial letter-spacing (tracking) on ${font.language} scripts, as positive tracking breaks cursive letter connections in ${font.category} typography.`,
        'In Adobe Photoshop, Illustrator, or InDesign, enable the "Middle Eastern & South Asian Composer" under Paragraph settings before typing RTL text.',
        `Use ${font.fontFormat} system installation when exporting high-DPI print PDFs so ligatures convert cleanly to outlines or embedded subsets.`,
      ]
    : font.language === 'Hindi'
    ? [
        `Maintain a line height of ${recommendedLineHeight} so upper vowel matras and lower conjuncts have clean breathing room between lines.`,
        'Enable the "World-Ready / South Asian" text engine in Adobe Creative Cloud applications to ensure proper Devanagari conjunct shaping.',
        'Avoid stretching or compressing horizontal scale, which distorts the continuous shirorekha top bar.',
        'Test numbers, half-letters (halant forms), and punctuation in the live previewer before finalizing print artwork.',
      ]
    : [
        `Pair ${font.name} with clear typographic hierarchy—use ${recommendedHeadingSize} for headings and ${recommendedBodySize} for sustained reading.`,
        `Apply a comfortable line height of ${recommendedLineHeight} for paragraphs, tightening slightly to 1.1–1.25 for oversized display headlines.`,
        'Verify contrast ratios (at least 4.5:1 for body text) when placing light weights over photography or dark backgrounds.',
        `Stick to ${font.weights.join(', ')} native weights included in the ${font.fontFormat} package rather than synthetic browser bolding.`,
      ];

  const webPublishingTips: string[] = [
    `Declare "${primaryFamilyName}" with appropriate generic fallbacks (${font.cssFontFamily}) and set font-display: swap to prevent invisible text during loading.`,
    isRTL
      ? 'Add dir="rtl" and lang="' + (font.language === 'Urdu' ? 'ur' : 'ar') + '" attributes to your HTML container so browsers apply native bidirectional punctuation rules.'
      : `Include an explicit lang="${font.language === 'Hindi' ? 'hi' : 'en'}" attribute on your root element for accurate hyphenation and screen-reader pronunciation.`,
    'Self-host or subset only the character ranges your site uses to keep First Contentful Paint fast on mobile connections.',
  ];

  const cssSnippet = `/* CSS Typography Rule for ${font.name} */
@font-face {
  font-family: '${primaryFamilyName}';
  src: url('/fonts/${font.slug}.${font.fontFormat.toLowerCase()}') format('truetype');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}

.fontora-${font.slug} {
  font-family: ${font.cssFontFamily};
  line-height: ${font.language === 'Urdu' && font.category === 'Nastaleeq' ? '2.2' : isRTL ? '1.9' : '1.6'};${
    isRTL ? '\n  direction: rtl;\n  text-align: right;' : ''
  }
}`;

  return {
    designTips,
    webPublishingTips,
    recommendedLineHeight,
    recommendedBodySize,
    recommendedHeadingSize,
    cssSnippet,
  };
}

export function getSuggestedPairings(font: Font, allFonts: Font[]): Font[] {
  const candidates = allFonts.filter((f) => f.id !== font.id);

  // Prefer complementary categories within the same language or clean bilingual English companions
  const sameLangComplementary = candidates.filter(
    (f) => f.language === font.language && f.category !== font.category
  );

  const bilingualLatin =
    font.language !== 'English'
      ? candidates.filter(
          (f) =>
            f.language === 'English' &&
            (f.category === 'Sans Serif' || f.category === 'Serif')
        )
      : candidates.filter((f) => f.language === 'English' && f.category !== font.category);

  const picked: Font[] = [];
  if (sameLangComplementary.length > 0) {
    picked.push(sameLangComplementary[0]);
  }
  if (bilingualLatin.length > 0 && !picked.some((p) => p.id === bilingualLatin[0].id)) {
    picked.push(bilingualLatin[0]);
  }
  if (picked.length < 2) {
    for (const c of candidates) {
      if (!picked.some((p) => p.id === c.id)) {
        picked.push(c);
      }
      if (picked.length >= 2) break;
    }
  }

  return picked.slice(0, 2);
}
