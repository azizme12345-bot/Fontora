import { Font } from '../data/fonts';

export interface FontTechnicalSpecs {
  scriptSystem: string;
  direction: string;
  unicodeRanges: string;
  encoding: string;
  shapingFeatures: string;
  licenseType: string;
  commercialUseNote: string;
  weightSummary: string;
}

export interface FontPairingItem {
  font: Font;
  reason: string;
}

export interface RichFontDetailContent {
  overviewHistory: {
    heritageParagraph: string;
    releaseProfileParagraph: string;
  };
  typographyStyle: {
    anatomyParagraph: string;
    specs: FontTechnicalSpecs;
  };
  idealUseCases: {
    digitalBrandingParagraph: string;
    printCreativeParagraph: string;
    useCaseBullets: string[];
  };
  pairingsStyling: {
    pairingNarrative: string;
    stylingNarrative: string;
    pairings: FontPairingItem[];
    recommendedLineHeight: string;
    recommendedBodySize: string;
    recommendedHeadingSize: string;
    cssSnippet: string;
  };
  installationGuide: {
    desktopSteps: string[];
    mobileWebSteps: string[];
  };
}

function hashString(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function pickVariant<T>(items: T[], seedStr: string): T {
  const idx = hashString(seedStr) % items.length;
  return items[idx];
}

function parseFileSizeKB(sizeLabel: string): number {
  const match = sizeLabel.match(/([\d.]+)\s*(KB|MB)/i);
  if (!match) return 500;
  const val = parseFloat(match[1]);
  return match[2].toUpperCase() === 'MB' ? val * 1024 : val;
}

function formatTagPhrase(tags: string[]): string {
  const clean = tags
    .map((t) => t.trim())
    .filter(Boolean)
    .slice(0, 3);
  if (clean.length === 0) return 'multilingual typography';
  if (clean.length === 1) return clean[0].toLowerCase();
  if (clean.length === 2) return `${clean[0].toLowerCase()} and ${clean[1].toLowerCase()}`;
  return `${clean[0].toLowerCase()}, ${clean[1].toLowerCase()}, and ${clean[2].toLowerCase()}`;
}

function isOpenSourceLicense(license: string): boolean {
  const lower = license.toLowerCase();
  return (
    lower.includes('sil open font license') ||
    lower.includes('ofl') ||
    lower.includes('apache') ||
    lower.includes('ubuntu') ||
    lower.includes('crulp')
  );
}

function getScriptHeritageContext(font: Font): string {
  const seed = `${font.slug}-heritage`;
  if (font.language === 'Urdu') {
    if (font.category === 'Nastaleeq') {
      return pickVariant(
        [
          `Rooted in South Asian Perso-Arabic calligraphy, ${font.name} follows the ${font.category} tradition known for its sloping diagonal baseline, expressive terminal sweeps, and tightly nested word clusters across literary Urdu composition.`,
          `Drawing from classical Urdu manuscript craftsmanship, ${font.name} brings the cascading diagonal cadence of ${font.category} lettering into a standardized digital format engineered for contemporary OpenType text rendering.`,
          `${font.name} continues the literary heritage of Urdu ${font.category} typesetting, translating reed-pen stroke modulation and interconnected word shapes into scalable outlines designed for print and screen legibility.`,
        ],
        seed
      );
    }
    if (font.category === 'Naskh') {
      return pickVariant(
        [
          `Grounded in the structured manuscript lineage of ${font.category} script, ${font.name} keeps Urdu letters anchored to an even horizontal baseline for effortless scanning across digital screens and printed pages.`,
          `${font.name} adapts classic ${font.category} proportions to modern Urdu computing, balancing open letterforms and crisp diacritic spacing without vertical crowding in body copy or interfaces.`,
          `Inspired by clean editorial ${font.category} typography, ${font.name} preserves unmistakable Urdu character joins while prioritizing uniform line rhythm across extended articles and structured layouts.`,
        ],
        seed
      );
    }
    return pickVariant(
      [
        `${font.name} draws upon decorative Urdu ${font.category.toLowerCase()} artistry, turning expressive pen-inspired forms into keyboard-ready Unicode glyphs for cultural headlines, invitations, and display banners.`,
        `Rooted in ceremonial and display Urdu lettering, ${font.name} embodies the ${font.category} aesthetic with distinctive silhouettes suited for visual storytelling and memorable titles.`,
        `${font.name} translates traditional ${font.category.toLowerCase()} Urdu lettercraft into modern digital outlines, uniting artistic flair with everyday Unicode compatibility across creative applications.`,
      ],
      seed
    );
  }

  if (font.language === 'Arabic') {
    if (font.category === 'Quranic' || font.category === 'Traditional Arabic') {
      return pickVariant(
        [
          `Anchored in classical ${font.category} manuscript conventions, ${font.name} prioritizes balanced harakat vocalization marks and unmistakable dot clarity across sacred, educational, and scholarly Arabic editions.`,
          `${font.name} reflects centuries of formal Arabic bookmaking, pairing disciplined pen proportions in the ${font.category} style with crisp modern glyph rendering across printed and digital layouts.`,
          `Modeled after classical ${font.category} script heritage, ${font.name} preserves traditional ligature rhythm and legible vowel positioning for serious literary and cultural publication.`,
        ],
        seed
      );
    }
    if (font.category === 'Modern Arabic') {
      return pickVariant(
        [
          `${font.name} emerges from contemporary ${font.category} design, simplifying stroke transitions so Arabic copy sits naturally alongside geometric Latin typography in modern bilingual interfaces.`,
          `Built for modern screen grids, ${font.name} channels the clean discipline of ${font.category} lettering with crisp terminals and balanced counter openings for responsive digital reading.`,
          `Reflecting modern Middle Eastern editorial standards, ${font.name} brings streamlined ${font.category} geometry to digital products, branding systems, and clean multilingual layouts.`,
        ],
        seed
      );
    }
    return pickVariant(
      [
        `${font.name} channels the expressive heritage of ${font.category}, translating hand-inked calligraphic rhythm into scalable ${font.fontFormat} outlines for focal titles and cultural graphics.`,
        `Rooted in ornamental ${font.category} tradition, ${font.name} captures sweeping stroke contrast and decorative flair for posters, event banners, and focal Arabic artwork.`,
      ],
      seed
    );
  }

  if (font.language === 'Hindi') {
    return pickVariant(
      [
        `Steeped in Devanagari typographic heritage, ${font.name} brings ${font.category.toLowerCase()} proportions to Hindi script, maintaining a steady shirorekha headline bar across complex conjuncts and vowel signs.`,
        `${font.name} continues the evolution of digital Hindi typesetting in the ${font.category} style, balancing traditional abugida geometry with crisp screen rendering for modern readers.`,
        `Crafted for Devanagari publications, ${font.name} unites the horizontal continuity of classic Hindi lettering with modern ${font.category.toLowerCase()} character clarity across digital and print workflows.`,
      ],
      seed
    );
  }

  if (font.language === 'Roman Urdu') {
    return pickVariant(
      [
        `Reflecting South Asia's digital communication culture, ${font.name} applies a ${font.category.toLowerCase()} Latin voice tailored specifically for expressive Roman Urdu phrasing across social feeds and titles.`,
        `${font.name} bridges conversational Urdu cadence and Latin letterforms, giving Roman Urdu captions, quotes, and thumbnails a bold ${font.category.toLowerCase()} personality on mobile screens.`,
        `Designed around the rhythm of phonetic Roman Urdu, ${font.name} delivers immediate visual impact in the ${font.category.toLowerCase()} style for creative banners and digital messaging.`,
      ],
      seed
    );
  }

  if (font.category === 'Serif' || font.category === 'Slab Serif') {
    return pickVariant(
      [
        `Drawing on classic editorial typography, ${font.name} represents the English ${font.category} tradition with structured terminals and deliberate stroke contrast suited for sustained reading and display headers.`,
        `Rooted in centuries of book and magazine typesetting, ${font.name} channels ${font.category} authority for long-form essays, brand identity lockups, and refined publication design.`,
        `${font.name} carries forward timeless ${font.category} craft, pairing crisp proportions with enduring legibility across editorial websites, print monographs, and portfolio layouts.`,
      ],
      seed
    );
  }

  if (font.category === 'Monospace') {
    return pickVariant(
      [
        `Continuing the legacy of typewriter and terminal typography, ${font.name} enforces uniform horizontal spacing in the ${font.category} style for unmistakable code alignment and numeric legibility.`,
        `Built in the functional ${font.category} tradition, ${font.name} prioritizes unambiguous punctuation, crisp symbol differentiation, and effortless vertical column scanning in technical tools.`,
      ],
      seed
    );
  }

  if (font.category === 'Handwriting') {
    return pickVariant(
      [
        `Inspired by personal ink lettering, ${font.name} brings organic ${font.category.toLowerCase()} warmth and natural baseline variation to invitations, quotes, and expressive brand accents.`,
        `${font.name} captures relaxed pen-on-paper movement, translating informal ${font.category.toLowerCase()} strokes into clean vector outlines for creative stationery and social graphics.`,
      ],
      seed
    );
  }

  return pickVariant(
    [
      `Shaped by contemporary English ${font.category.toLowerCase()} principles, ${font.name} focuses on clean geometry, open apertures, and dependable clarity across desktop monitors and mobile viewports.`,
      `Following the evolution of modern ${font.category} type design, ${font.name} removes unnecessary ornamentation to keep digital interfaces, editorial headings, and marketing pages crisp.`,
      `${font.name} exemplifies functional ${font.category} craftsmanship, offering balanced proportions tailored to contemporary web publishing, brand collateral, and user interface systems.`,
    ],
    seed
  );
}

export function getTechnicalSpecs(font: Font): FontTechnicalSpecs {
  const isOpenSource = isOpenSourceLicense(font.license);
  const licenseType = isOpenSource ? `${font.license} (Open-Source)` : font.license;
  const commercialUseNote = isOpenSource
    ? `Allows personal, educational, and commercial usage under ${font.license} guidelines.`
    : `Available for free personal use and evaluation; confirm commercial rights with ${font.designer}.`;

  const weightSummary =
    font.weights.length > 1
      ? `${font.weights.join(', ')} (${font.weights.length} styles)`
      : `${font.weights[0] || 'Regular'} (1 style)`;

  switch (font.language) {
    case 'Urdu':
      return {
        scriptSystem: 'Perso-Arabic (Urdu)',
        direction: 'Right-to-Left (RTL)',
        unicodeRanges: 'U+0600–U+06FF, U+0750–U+077F, U+FB50–U+FDFF',
        encoding: 'UTF-8 Unicode',
        shapingFeatures:
          font.category === 'Nastaleeq'
            ? 'Contextual Ligatures (calt), Mark Positioning (mark), Cursive Attachment (curs)'
            : 'Arabic Positional Shaping (init, medi, fina, isol), Contextual Ligatures',
        licenseType,
        commercialUseNote,
        weightSummary,
      };
    case 'Arabic':
      return {
        scriptSystem: 'Arabic Script',
        direction: 'Right-to-Left (RTL)',
        unicodeRanges: 'U+0600–U+06FF, U+08A0–U+08FF, U+FE70–U+FEFF',
        encoding: 'UTF-8 Unicode',
        shapingFeatures:
          'Positional Forms (init, medi, fina, isol), Diacritic Marks (mark, mkmk), Ligatures (liga)',
        licenseType,
        commercialUseNote,
        weightSummary,
      };
    case 'Hindi':
      return {
        scriptSystem: 'Devanagari (Indic Abugida)',
        direction: 'Left-to-Right (LTR)',
        unicodeRanges: 'U+0900–U+097F, U+A8E0–U+A8FF',
        encoding: 'UTF-8 Unicode',
        shapingFeatures:
          'Indic OpenType Shaping (akhn, rphf, blwf, half, cjct), Matra Placement',
        licenseType,
        commercialUseNote,
        weightSummary,
      };
    case 'Roman Urdu':
      return {
        scriptSystem: 'Basic & Extended Latin',
        direction: 'Left-to-Right (LTR)',
        unicodeRanges: 'U+0020–U+007F, U+00A0–U+024F',
        encoding: 'UTF-8 Unicode',
        shapingFeatures: 'Kerning Pairs (kern), Standard Ligatures (liga), Tabular Numerals',
        licenseType,
        commercialUseNote,
        weightSummary,
      };
    case 'English':
    default:
      return {
        scriptSystem: 'Basic & Extended Latin',
        direction: 'Left-to-Right (LTR)',
        unicodeRanges: 'U+0020–U+007F, U+00A0–U+024F, U+2000–U+206F',
        encoding: 'UTF-8 Unicode',
        shapingFeatures:
          font.category === 'Monospace'
            ? 'Fixed Advance Width, Coding Ligatures (calt), Distinct Zero/O'
            : 'Kerning Pairs (kern), Standard Ligatures (liga), Screen Hinting',
        licenseType,
        commercialUseNote,
        weightSummary,
      };
  }
}

export function getSuggestedPairings(font: Font, allFonts: Font[]): Font[] {
  const candidates = allFonts.filter((f) => f.id !== font.id);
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
    const idx = hashString(`${font.slug}-pair1`) % sameLangComplementary.length;
    picked.push(sameLangComplementary[idx]);
  }
  if (bilingualLatin.length > 0) {
    const filteredLatin = bilingualLatin.filter((f) => !picked.some((p) => p.id === f.id));
    if (filteredLatin.length > 0) {
      const idx = hashString(`${font.slug}-pair2`) % filteredLatin.length;
      picked.push(filteredLatin[idx]);
    }
  }
  if (picked.length < 2) {
    const fallbackPool = candidates.filter((f) => !picked.some((p) => p.id === f.id));
    if (fallbackPool.length > 0) {
      const idx = hashString(`${font.slug}-pair3`) % fallbackPool.length;
      picked.push(fallbackPool[idx]);
    }
  }

  return picked.slice(0, 2);
}

function buildTailoredUseCases(font: Font): {
  digitalBrandingParagraph: string;
  printCreativeParagraph: string;
  useCaseBullets: string[];
} {
  const tagListLower = font.tags.map((t) => t.toLowerCase());
  const tagPhrase = formatTagPhrase(font.tags);
  const hasBold = font.weights.some((w) => w === 'Bold' || w === 'Black' || w === 'ExtraBold');
  const hasLight = font.weights.some((w) => w === 'Light');
  const sizeKB = parseFileSizeKB(font.fileSize);

  const digitalAngle = pickVariant(
    [
      `Across websites, apps, and brand identity kits, ${font.name} brings ${font.language} ${font.category.toLowerCase()} character tailored to ${tagPhrase}.`,
      `For digital teams and content creators, ${font.name} builds visual presence in ${font.language} headlines and graphics centered on ${tagPhrase}.`,
      `In web design and visual branding, ${font.name} delivers crisp ${font.category.toLowerCase()} styling suited for ${tagPhrase} across responsive displays.`,
    ],
    `${font.slug}-digital`
  );

  const weightDigitalNote = hasBold
    ? `Its bold styles anchor hero banners and social thumbnails cleanly.`
    : hasLight
    ? `Its light weight adds airy contrast to minimalist editorial headers.`
    : `Its focused ${font.weights[0] || 'Regular'} weight loads predictably in web layouts.`;

  const digitalBrandingParagraph = `${digitalAngle} ${weightDigitalNote}`;

  const printAngle = pickVariant(
    [
      `Beyond screens, ${font.name} performs reliably in print workflows and studio publishing tools.`,
      `In physical print production, ${font.name} transfers ${font.designer}'s ${font.fontFormat} outlines onto paper and signage.`,
      `When exported to print PDFs, ${font.name} preserves accurate glyph proportions across structured page layouts.`,
    ],
    `${font.slug}-print`
  );

  const sizePrintNote =
    sizeKB > 1500
      ? `Its ${font.fileSize} package carries extensive contextual glyph forms for literary print editions and formal multi-page documents.`
      : `Its ${font.fileSize} footprint makes sharing across studio desktops, commercial printers, and mobile design teams effortless.`;

  const printCreativeParagraph = `${printAngle} ${sizePrintNote}`;

  const bullets: string[] = [];
  if (tagListLower.some((t) => t.includes('poetry') || t.includes('literary') || t.includes('book'))) {
    bullets.push(`${font.language} poetry books, literary journals, and formatted page interiors`);
  } else if (tagListLower.some((t) => t.includes('quran') || t.includes('islamic') || t.includes('spiritual'))) {
    bullets.push(`Religious manuscripts, sacred verses, and cultural community posters`);
  } else if (tagListLower.some((t) => t.includes('code') || t.includes('developer') || t.includes('terminal'))) {
    bullets.push(`Developer docs, IDE themes, terminal previews, and data tables`);
  } else if (tagListLower.some((t) => t.includes('wedding') || t.includes('invitation') || t.includes('greeting'))) {
    bullets.push(`Wedding invitations, greeting cards, certificates, and event signage`);
  } else {
    bullets.push(`${font.language} brand headers, identity mockups, and campaign banners`);
  }

  if (tagListLower.some((t) => t.includes('web') || t.includes('ui') || t.includes('clean') || t.includes('modern'))) {
    bullets.push(`Responsive websites, app interfaces, and bilingual UI labels`);
  } else if (tagListLower.some((t) => t.includes('newspaper') || t.includes('legal') || t.includes('textbook'))) {
    bullets.push(`Editorial columns, academic handouts, textbooks, and print layouts`);
  } else {
    bullets.push(`Digital articles, landing page titles, and custom ${font.category.toLowerCase()} headers`);
  }

  if (tagListLower.some((t) => t.includes('youtube') || t.includes('social') || t.includes('instagram') || t.includes('banner'))) {
    bullets.push(`YouTube thumbnails, Reels captions, and social quote graphics`);
  } else {
    bullets.push(`Posters, slide decks, and video graphics in CapCut or PixelLab`);
  }

  bullets.push(
    `Print collateral emphasizing ${tagPhrase} with ${font.weights.join(' / ')} weights`
  );

  return {
    digitalBrandingParagraph,
    printCreativeParagraph,
    useCaseBullets: bullets,
  };
}

export function getRichFontDetailContent(font: Font, allFonts: Font[]): RichFontDetailContent {
  const isRTL = font.language === 'Urdu' || font.language === 'Arabic';
  const specs = getTechnicalSpecs(font);
  const tagPhrase = formatTagPhrase(font.tags);
  const sizeKB = parseFileSizeKB(font.fileSize);
  const openSource = isOpenSourceLicense(font.license);

  // Section 1: Overview & History
  const heritageBase = getScriptHeritageContext(font);
  const designerBridge = pickVariant(
    [
      `Created by ${font.designer}, this release emphasizes ${tagPhrase} for ${font.language} projects.`,
      `Engineered by ${font.designer}, the font pairs ${font.category.toLowerCase()} styling with support for ${tagPhrase}.`,
      `Authored by ${font.designer}, ${font.name} delivers dependable ${font.language} rendering across ${tagPhrase}.`,
    ],
    `${font.slug}-designer`
  );
  const heritageParagraph = `${heritageBase} ${designerBridge}`;

  const licenseOverview = openSource
    ? `Under the ${font.license}, it permits open personal, educational, and commercial use across websites and print media.`
    : `Released under the ${font.license}, it covers personal testing and projects, with commercial rights verified via ${font.designer}.`;

  const releaseProfileParagraph = pickVariant(
    [
      `Packaged as a ${font.fileSize} ${font.fontFormat} file with ${specs.weightSummary}, ${font.name} fits smoothly into desktop suites and web stylesheets. ${licenseOverview}`,
      `Delivered in ${font.fontFormat} format (${font.fileSize}) covering ${specs.weightSummary}, ${font.name} installs cleanly across desktop, mobile, and CSS workflows. ${licenseOverview}`,
      `Available as a ${font.fontFormat} download (${font.fileSize}) with ${specs.weightSummary}, ${font.name} streamlines deployment for solo creators and studios. ${licenseOverview}`,
    ],
    `${font.slug}-release`
  );

  // Section 2: Typography Features & Design Style
  const anatomyFocus =
    font.language === 'Urdu' && font.category === 'Nastaleeq'
      ? `Its sloping diagonal connectors, nested ligature clusters, and tapered terminals require generous vertical spacing so strokes flow cleanly.`
      : isRTL
      ? `Its cursive joins, open apertures, and clear diacritic placement sustain sharp word recognition across right-to-left lines.`
      : font.language === 'Hindi'
      ? `Its continuous shirorekha top bar, balanced matra spacing, and clean conjuncts keep Devanagari words cohesive across sizes.`
      : font.category === 'Monospace'
      ? `Every glyph shares an identical advance width, ensuring clean vertical alignment in code editors and tabular listings.`
      : `Controlled stroke contrast, balanced kerning pairs, and crisp terminals maintain clean visual rhythm across headings and copy.`;

  const footprintInsight =
    sizeKB > 1500
      ? `At ${font.fileSize}, its ${font.fontFormat} file stores rich contextual glyph variants.`
      : sizeKB < 250
      ? `Its lean ${font.fileSize} footprint renders quickly on mobile connections.`
      : `Its ${font.fileSize} package balances thorough glyph coverage with fast loading.`;

  const anatomyParagraph = pickVariant(
    [
      `Stylistically, ${font.name} showcases ${font.category} proportions crafted for ${font.language} text. ${anatomyFocus} Offered in ${specs.weightSummary}, ${footprintInsight}`,
      `Visually, ${font.name} merges ${font.category.toLowerCase()} geometry with dependable ${font.language} legibility. ${anatomyFocus} Built with ${specs.weightSummary}, ${footprintInsight}`,
      `Examining its letterforms, ${font.name} highlights core ${font.language} ${font.category} traits. ${anatomyFocus} Including ${specs.weightSummary}, ${footprintInsight}`,
    ],
    `${font.slug}-anatomy`
  );

  // Section 3: Ideal Use Cases
  const idealUseCases = buildTailoredUseCases(font);

  // Section 4: Pairings & Styling Recommendations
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
      ? '18px – 22px'
      : isRTL
      ? '16px – 20px'
      : '15px – 18px';

  const recommendedHeadingSize =
    font.category === 'Display' ||
    font.category === 'Calligraphy' ||
    font.category === 'Arabic Calligraphy'
      ? '32px – 64px'
      : '26px – 48px';

  const rawPairings = getSuggestedPairings(font, allFonts);
  const pairings: FontPairingItem[] = rawPairings.map((paired, index) => ({
    font: paired,
    reason:
      index === 0
        ? `Balances ${font.name}'s ${font.category} voice with ${paired.category} clarity for ${paired.language} hierarchy.`
        : `Complements ${font.name} across ${paired.language} captions, navigation, and bilingual labels.`,
  }));

  const pairingNarrative =
    pairings.length >= 2
      ? pickVariant(
          [
            `Create clear visual contrast around ${font.name} by pairing it with ${pairings[0].font.name} for secondary copy or ${pairings[1].font.name} for bilingual labels.`,
            `Strong hierarchy emerges when ${font.name} sits beside partners like ${pairings[0].font.name} or ${pairings[1].font.name} so headings stay distinct.`,
            `For multi-level layouts using ${font.name}, combine it with ${pairings[0].font.name} or ${pairings[1].font.name} to separate UI labels from display copy.`,
          ],
          `${font.slug}-pair-text`
        )
      : `Pair ${font.name} with a clean neutral body typeface so primary ${font.language} titles stand out.`;

  const spacingRule = isRTL
    ? pickVariant(
        [
          `Keep letter-spacing at zero for ${font.name} so ${font.language} joins stay intact; apply ${recommendedLineHeight} line-height across ${recommendedHeadingSize} titles and ${recommendedBodySize} text.`,
          `Avoid positive tracking on ${font.name} to preserve ${font.category} ligatures; use ${recommendedHeadingSize} headings with ${recommendedBodySize} copy at ${recommendedLineHeight} line-height.`,
          `Protect cursive flow in ${font.name} by avoiding tracking and using ${recommendedLineHeight} line-height with ${recommendedBodySize} body and ${recommendedHeadingSize} headers.`,
        ],
        `${font.slug}-spacing`
      )
    : font.language === 'Hindi'
    ? pickVariant(
        [
          `Protect the Devanagari shirorekha bar in ${font.name} from horizontal distortion, setting ${recommendedLineHeight} line-height across ${recommendedBodySize} body and ${recommendedHeadingSize} headings.`,
          `Maintain clear ${font.category} Hindi spacing in ${font.name} with ${recommendedLineHeight} line-height, ${recommendedHeadingSize} display titles, and ${recommendedBodySize} reading text.`,
          `Keep ${font.name} unstretched so Devanagari conjuncts render smoothly at ${recommendedBodySize} body and ${recommendedHeadingSize} heading scales (${recommendedLineHeight} line-height).`,
        ],
        `${font.slug}-spacing`
      )
    : pickVariant(
        [
          `Style ${font.name} at ${recommendedHeadingSize} for headings and ${recommendedBodySize} for body text with ${recommendedLineHeight} line-height across native ${font.weights[0] || 'Regular'} weights.`,
          `For clean ${font.category} hierarchy with ${font.name}, pair ${recommendedHeadingSize} titles and ${recommendedBodySize} copy at ${recommendedLineHeight} line-height cleanly.`,
          `Keep ${font.name} crisp by matching ${recommendedBodySize} body copy with ${recommendedHeadingSize} headers at ${recommendedLineHeight} line-height and strong foreground contrast.`,
        ],
        `${font.slug}-spacing`
      );

  const cssSnippet = `@font-face {
  font-family: '${primaryFamilyName}';
  src: url('/fonts/${font.slug}.${font.fontFormat.toLowerCase()}') format('truetype');
  font-weight: 400;
  font-display: swap;
}
.font-${font.slug} {
  font-family: ${font.cssFontFamily};
  line-height: ${font.language === 'Urdu' && font.category === 'Nastaleeq' ? '2.2' : isRTL ? '1.9' : '1.6'};${
    isRTL ? '\n  direction: rtl;\n  text-align: right;' : ''
  }
}`;

  // Section 5: Step-by-Step Installation & Usage Guide
  const composerTip = isRTL
    ? `Enable the Middle Eastern & South Asian text composer in Photoshop or Illustrator so ${font.name} shapes ${font.language} ligatures properly.`
    : font.language === 'Hindi'
    ? `Enable the World-Ready Composer in Adobe apps so ${font.name} joins Devanagari conjuncts cleanly across documents.`
    : `Restart open creative apps like Photoshop, Word, or Figma Desktop so ${font.name} appears inside your font selector.`;

  const ext = font.fontFormat.toLowerCase();
  const desktopSteps = [
    `Download the ${font.name} (${font.fileSize}) .${ext} font package using the button above.`,
    `On Windows 10 or 11, right-click the .${ext} file and click Install for all users; on macOS, open it inside Apple Font Book.`,
    composerTip,
  ];

  const htmlAttr = isRTL
    ? `dir="rtl" and lang="${font.language === 'Urdu' ? 'ur' : 'ar'}"`
    : `lang="${font.language === 'Hindi' ? 'hi' : 'en'}"`;

  const mobileWebSteps = [
    `On Android devices, import ${font.name}.${ext} from your Downloads folder inside PixelLab, CapCut, InShot, or Canva.`,
    `On iPhone or iPad, locate the .${ext} file in Apple Files and install via iFont, Phonto, or Procreate.`,
    `For web embedding, load ${font.name} using CSS @font-face with font-display: swap and set ${htmlAttr}.`,
  ];

  return {
    overviewHistory: {
      heritageParagraph,
      releaseProfileParagraph,
    },
    typographyStyle: {
      anatomyParagraph,
      specs,
    },
    idealUseCases,
    pairingsStyling: {
      pairingNarrative,
      stylingNarrative: spacingRule,
      pairings,
      recommendedLineHeight,
      recommendedBodySize,
      recommendedHeadingSize,
      cssSnippet,
    },
    installationGuide: {
      desktopSteps,
      mobileWebSteps,
    },
  };
}
