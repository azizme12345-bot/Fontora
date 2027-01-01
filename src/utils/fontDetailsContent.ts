import { Font } from '../data/fonts';
import {
  getActualFontFamily,
  getActualFontFilename,
  isVerifiedExactFontMatch,
} from './downloadFont';

export interface FontTechnicalSpecs {
  scriptSystem: string;
  direction: string;
  unicodeRanges: string;
  encoding: string;
  shapingFeatures: string;
  licenseType: string;
  commercialUseNote: string;
  weightSummary: string;
  actualFamily: string;
  actualFilename: string;
  isExactMatch: boolean;
  isVariableFont: boolean;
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

function formatTagPhrase(tags: string[]): string {
  const clean = tags
    .map((t) => t.trim())
    .filter(Boolean)
    .slice(0, 4);
  if (clean.length === 0) return 'general typography';
  return clean.map((t) => t.toLowerCase()).join(', ');
}

function isKnownOpenSourceRepoLicense(font: Font): boolean {
  const url = font.fontFileUrl.toLowerCase();
  const lower = font.license.toLowerCase();
  const fromGoogleFonts = url.includes('cdn.jsdelivr.net/gh/google/fonts@main/');
  const mentionsOpenLicense =
    lower.includes('sil open font license') ||
    lower.includes('apache license') ||
    lower.includes('ubuntu font license');
  return fromGoogleFonts && mentionsOpenLicense;
}

export function getTechnicalSpecs(font: Font): FontTechnicalSpecs {
  const actualFamily = getActualFontFamily(font);
  const actualFilename = getActualFontFilename(font);
  const isExactMatch = isVerifiedExactFontMatch(font);
  const isVariableFont = /\[.*?(wght|wdth|opsz|slnt|HEXP).*?\]/i.test(actualFilename);
  const verifiedOpenSource = isKnownOpenSourceRepoLicense(font) && isExactMatch;

  const licenseType = verifiedOpenSource
    ? `${font.license} (upstream license file unbundled here — verify before redistribution)`
    : `${font.license} (listed metadata; verify actual file license before commercial use)`;

  const commercialUseNote = verifiedOpenSource
    ? `Hosted from the Google Fonts repository under ${font.license}. Review the official license text (e.g., OFL.txt or LICENSE.txt) in the upstream repository before commercial redistribution or embedding.`
    : `Commercial usage rights are NOT independently verified by Fontora for this listing. Because this entry downloads ${actualFilename} (${actualFamily}), confirm the actual file's license before any commercial project.`;

  const weightSummary = isVariableFont
    ? `Variable font file (${font.weights.join(', ')} listed)`
    : font.weights.length > 1
    ? `${font.weights.join(', ')} (single static file downloaded; additional weights may require the full upstream family)`
    : `${font.weights[0] || 'Regular'} (static file)`;

  switch (font.language) {
    case 'Urdu':
      return {
        scriptSystem: 'Perso-Arabic (Urdu)',
        direction: 'Right-to-Left (RTL)',
        unicodeRanges: 'U+0600–U+06FF, U+0750–U+077F, U+FB50–U+FDFF',
        encoding: 'UTF-8 Unicode',
        shapingFeatures:
          actualFamily.toLowerCase().includes('nastaliq') ||
          font.category === 'Nastaleeq'
            ? 'Requires OpenType shaping: contextual alternates (calt), cursive attachment (curs), and mark positioning (mark)'
            : 'Requires OpenType Arabic positional shaping (init, medi, fina, isol) and ligatures (liga)',
        licenseType,
        commercialUseNote,
        weightSummary,
        actualFamily,
        actualFilename,
        isExactMatch,
        isVariableFont,
      };
    case 'Arabic':
      return {
        scriptSystem: 'Arabic Script',
        direction: 'Right-to-Left (RTL)',
        unicodeRanges: 'U+0600–U+06FF, U+08A0–U+08FF, U+FE70–U+FEFF',
        encoding: 'UTF-8 Unicode',
        shapingFeatures:
          'Positional forms (init, medi, fina, isol), vowel mark positioning (mark, mkmk), and standard ligatures (liga)',
        licenseType,
        commercialUseNote,
        weightSummary,
        actualFamily,
        actualFilename,
        isExactMatch,
        isVariableFont,
      };
    case 'Hindi':
      return {
        scriptSystem: 'Devanagari',
        direction: 'Left-to-Right (LTR)',
        unicodeRanges: 'U+0900–U+097F, U+A8E0–U+A8FF',
        encoding: 'UTF-8 Unicode',
        shapingFeatures:
          'Indic OpenType shaping (akhn, rphf, blwf, half, cjct) and matra positioning',
        licenseType,
        commercialUseNote,
        weightSummary,
        actualFamily,
        actualFilename,
        isExactMatch,
        isVariableFont,
      };
    case 'Roman Urdu':
      return {
        scriptSystem: 'Latin (Roman Urdu uses Latin letters)',
        direction: 'Left-to-Right (LTR)',
        unicodeRanges: 'U+0020–U+007F, U+00A0–U+024F',
        encoding: 'UTF-8 Unicode',
        shapingFeatures: 'Kerning pairs (kern) and standard ligatures (liga)',
        licenseType,
        commercialUseNote,
        weightSummary,
        actualFamily,
        actualFilename,
        isExactMatch,
        isVariableFont,
      };
    case 'English':
    default:
      return {
        scriptSystem: 'Latin',
        direction: 'Left-to-Right (LTR)',
        unicodeRanges: 'U+0020–U+007F, U+00A0–U+024F, U+2000–U+206F',
        encoding: 'UTF-8 Unicode',
        shapingFeatures:
          font.category === 'Monospace'
            ? 'Fixed-width glyph spacing and kerning disabled by design'
            : 'Kerning pairs (kern) and standard ligatures (liga)',
        licenseType,
        commercialUseNote,
        weightSummary,
        actualFamily,
        actualFilename,
        isExactMatch,
        isVariableFont,
      };
  }
}

export function getSuggestedPairings(font: Font, allFonts: Font[]): Font[] {
  const actualFam = getActualFontFamily(font).toLowerCase();
  const candidates = allFonts.filter(
    (f) => f.id !== font.id && getActualFontFamily(f).toLowerCase() !== actualFam
  );
  const sameLangComplementary = candidates.filter(
    (f) =>
      f.language === font.language &&
      f.category !== font.category &&
      isVerifiedExactFontMatch(f)
  );
  const bilingualLatin = candidates.filter(
    (f) =>
      f.language === 'English' &&
      (f.category === 'Sans Serif' || f.category === 'Serif') &&
      isVerifiedExactFontMatch(f)
  );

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
    const fallbackPool = candidates.filter(
      (f) => !picked.some((p) => p.id === f.id) && isVerifiedExactFontMatch(f)
    );
    if (fallbackPool.length > 0) {
      const idx = hashString(`${font.slug}-pair3`) % fallbackPool.length;
      picked.push(fallbackPool[idx]);
    }
  }

  return picked.slice(0, 2);
}

export function getRichFontDetailContent(font: Font, allFonts: Font[]): RichFontDetailContent {
  const isRTL = font.language === 'Urdu' || font.language === 'Arabic';
  const specs = getTechnicalSpecs(font);
  const tagPhrase = formatTagPhrase(font.tags);
  const ext = font.fontFormat.toLowerCase();

  // Section 1: Accurate Overview & File Provenance (no invented history)
  const heritageParagraph = specs.isExactMatch
    ? `${font.name} is cataloged under ${font.language} (${font.category}) and maps directly to the ${specs.actualFamily} font file (${specs.actualFilename}) served from the open-source Google Fonts repository. Listed designer attribution: ${font.designer}.`
    : `${font.name} is listed in Fontora's ${font.language} (${font.category}) catalog, but its original font binary is not bundled here. Instead, this page previews and serves the open-source ${specs.actualFamily} file (${specs.actualFilename}) from Google Fonts as a compatible substitute. Catalog metadata lists "${font.designer}", which has not been independently verified for the substitute file.`;

  const releaseProfileParagraph = `${specs.isVariableFont ? `This download is a variable ${font.fontFormat} file` : `This download is a static ${font.fontFormat} file`} named ${specs.actualFilename}. ${specs.commercialUseNote}`;

  // Section 2: Typography Characteristics (factual, script-specific)
  const scriptBehavior =
    font.language === 'Urdu' &&
    (specs.actualFamily.toLowerCase().includes('nastaliq') || font.category === 'Nastaleeq')
      ? 'Urdu Nastaleeq ligatures stack diagonally and extend well above and below the baseline. Always leave extra vertical line-height (around 2.0–2.4) so tall strokes and dots do not collide between lines.'
      : isRTL
      ? 'Arabic-script text connects right-to-left using contextual letter forms. Avoid positive CSS letter-spacing, which breaks connected strokes inside words.'
      : font.language === 'Hindi'
      ? 'Devanagari letters join along a continuous horizontal shirorekha bar with vowel marks placed above and below. Keep adequate line-height (1.5–1.75) so matras remain legible.'
      : font.category === 'Monospace'
      ? 'Monospace glyphs share uniform horizontal width, making columns of code, tabular figures, and alignment-sensitive layouts line up vertically.'
      : `Preview ${specs.actualFamily} with your exact target headline and body copy in the Type Tester above to inspect kerning, contrast, and punctuation before shipping.`;

  const anatomyParagraph = `Rendered family: ${specs.actualFamily} (${specs.actualFilename}). ${scriptBehavior} Listed catalog size is ${font.fileSize}; verify exact downloaded byte size in your browser or file manager.`;

  // Section 3: Practical Use Cases
  const digitalBrandingParagraph = `Commonly considered for ${tagPhrase}. Test ${specs.actualFamily} at both mobile (14px–18px) and display (32px–56px) sizes in the tester above to confirm readability on your target backgrounds.`;

  const printCreativeParagraph = `Before sending any PDF or graphic to a commercial printer, embed or outline the ${specs.actualFilename} glyphs in your design software and confirm the font license permits your intended distribution.`;

  const useCaseBullets: string[] = [
    `${font.language} layouts needing ${font.category.toLowerCase()} styling (${tagPhrase})`,
    isRTL
      ? 'Right-to-left headlines, poetry graphics, or web sections with dir="rtl"'
      : font.language === 'Hindi'
      ? 'Devanagari documents, web pages, and posters with lang="hi"'
      : 'Headlines, UI labels, or social graphics in Latin script',
    `Web CSS testing using @font-face or Google Fonts CSS2 for ${specs.actualFamily}`,
    `Desktop and mobile graphics apps that accept .${ext} font files`,
  ];

  // Section 4: Pairings & Styling Recommendations
  const recommendedLineHeight =
    font.language === 'Urdu' &&
    (specs.actualFamily.toLowerCase().includes('nastaliq') || font.category === 'Nastaleeq')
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
        ? `Pairs ${specs.actualFamily} with ${getActualFontFamily(paired)} (${paired.category}) for clear heading/body contrast.`
        : `Provides a ${paired.language} companion face (${getActualFontFamily(paired)}) for captions and bilingual UI labels.`,
  }));

  const pairingNarrative =
    pairings.length >= 2
      ? `When building multi-script or editorial layouts around ${specs.actualFamily}, pair it with a contrasting companion such as ${pairings[0].font.name} or ${pairings[1].font.name}.`
      : `Pair ${specs.actualFamily} with a neutral body typeface so headings and reading copy remain easy to distinguish.`;

  const stylingNarrative = isRTL
    ? `Keep letter-spacing at 0 (normal) so ${font.language} characters stay joined. Suggested baseline settings: ${recommendedHeadingSize} for headings, ${recommendedBodySize} for body text, and ${recommendedLineHeight} line-height.`
    : font.language === 'Hindi'
    ? `Avoid excessive horizontal tracking so the Devanagari top bar stays unbroken. Suggested baseline settings: ${recommendedHeadingSize} for headings, ${recommendedBodySize} for body text, and ${recommendedLineHeight} line-height.`
    : `Suggested baseline settings: ${recommendedHeadingSize} for display headings, ${recommendedBodySize} for reading text, and ${recommendedLineHeight} line-height with strong foreground contrast.`;

  const cssFormatHint = ext === 'otf' ? 'opentype' : ext === 'woff2' ? 'woff2' : ext === 'woff' ? 'woff' : 'truetype';
  const cssSnippet = `@font-face {
  font-family: '${specs.actualFamily}';
  src: url('${font.fontFileUrl}') format('${cssFormatHint}');
  font-weight: 400;
  font-display: swap;
}
.font-${font.slug} {
  font-family: ${font.cssFontFamily};
  line-height: ${font.language === 'Urdu' && font.category === 'Nastaleeq' ? '2.2' : isRTL ? '1.9' : '1.6'};${
    isRTL ? '\n  direction: rtl;\n  text-align: right;' : ''
  }
}`;

  // Section 5: Accurate Installation Instructions referencing the REAL filename
  const composerTip = isRTL
    ? `In Adobe Photoshop or Illustrator, enable the Middle Eastern & South Asian text composer so ${font.language} shaping renders properly.`
    : font.language === 'Hindi'
    ? 'In Adobe Photoshop or Illustrator, enable the World-Ready Composer so Devanagari conjuncts join accurately.'
    : 'Restart open desktop apps (Word, Figma, Photoshop) so the newly installed font appears in the font picker.';

  const desktopSteps = [
    `Download ${specs.actualFilename} using the Download button above.`,
    `Windows 10/11: right-click ${specs.actualFilename} and select Install. macOS: double-click the file and click Install Font in Font Book.`,
    composerTip,
  ];

  const htmlAttr = isRTL
    ? `dir="rtl" lang="${font.language === 'Urdu' ? 'ur' : 'ar'}"`
    : `lang="${font.language === 'Hindi' ? 'hi' : 'en'}"`;

  const mobileWebSteps = [
    `Android: open PixelLab, CapCut, or InShot and import ${specs.actualFilename} from your Downloads folder.`,
    `iOS/iPadOS: save ${specs.actualFilename} in Files and install it using a font utility such as iFont or Phonto.`,
    `Web CSS: copy the Google Fonts <link> or @font-face snippet above and set ${htmlAttr} on the containing element.`,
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
    idealUseCases: {
      digitalBrandingParagraph,
      printCreativeParagraph,
      useCaseBullets,
    },
    pairingsStyling: {
      pairingNarrative,
      stylingNarrative,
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
