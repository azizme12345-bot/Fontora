/**
 * Single shared source of truth for checking whether a catalog record name
 * genuinely corresponds to the upstream open-source font file being served.
 */

const VERIFIED_ALIAS_SLUGS: Record<string, string> = {
  'noto-sans-devanagari': 'notosansdevanagari',
  'jakarta-roman-urdu': 'plusjakartasans',
  'space-grotesk-roman': 'spacegrotesk',
  'permanent-marker-roman-urdu': 'permanentmarker',
  'league-spartan-roman-urdu': 'leaguespartan',
  'dm-serif-roman-urdu': 'dmserifdisplay',
  'source-sans-pro': 'sourcesans3',
  'oi-arabic': 'oi',
  'playfair-roman-elite': 'playfairdisplay',
  'bebas-neue-roman-urdu': 'bebasneue',
  'cormorant-roman-urdu': 'cormorantgaramond',
  'instrument-serif-roman-urdu': 'instrumentserif',
  'abril-roman-urdu': 'abrilfatface',
  'kaushan-roman-urdu': 'kaushanscript',
  'russo-one-roman-urdu': 'russoone',
  'archivo-black-roman-urdu': 'archivoblack',
  'shadows-roman-urdu': 'shadowsintolight',
  'amatic-roman-urdu': 'amaticsc',
  'bodoni-roman-urdu': 'bodonimoda',
};

function normalizeFontToken(value: string): string {
  return value
    .toLowerCase()
    .replace(/\[.*?\]/g, '')
    .replace(/-(regular|bold|medium|light|italic|variable|web).*$/i, '')
    .replace(/\.(ttf|otf|woff2?)$/i, '')
    .replace(/[^a-z0-9]/g, '');
}

function getFilenameFromUrl(url: string): string {
  try {
    return decodeURIComponent(url.split('?')[0].split('#')[0].split('/').pop() || '');
  } catch {
    return '';
  }
}

export function isExactFontMatch(params: {
  slug?: string;
  name: string;
  actualFamily: string;
  fontFileUrl: string;
}): boolean {
  const { slug = '', name, actualFamily, fontFileUrl } = params;
  const filename = getFilenameFromUrl(fontFileUrl);
  const nameNorm = normalizeFontToken(name);
  const famNorm = normalizeFontToken(actualFamily);
  const fileNorm = normalizeFontToken(filename);

  if (!fileNorm || !nameNorm || !famNorm) return false;

  // Explicit verified slug-to-family matches (e.g., localized display titles or official Source Sans 3 successor)
  if (slug && VERIFIED_ALIAS_SLUGS[slug] === famNorm) {
    return true;
  }

  // Exact normalized equality (also handles short authentic names like "Oi")
  if (nameNorm === famNorm || nameNorm === fileNorm) return true;

  // Guard against generic "Noto" collisions across distinct subfamilies
  // (e.g. "Noto Naskh Arabic" or "Noto Kufi Arabic" must NOT match "Noto Sans Arabic").
  const nameWords = name
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
  const famWords = actualFamily
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean);

  if (nameWords[0] === 'noto' && famWords[0] === 'noto') {
    const compareCount = Math.min(3, famWords.length);
    return famWords.slice(0, compareCount).every((word, idx) => nameWords[idx] === word);
  }

  // Full family token contained cleanly inside the display name (e.g. "Cairo Modern Arabic" -> "Cairo")
  if (famNorm.length >= 4 && nameNorm.includes(famNorm)) {
    return true;
  }

  // Handle short single-word authentic family names (e.g. "Oi Heavy Display" -> "Oi")
  if (famWords.length === 1 && famWords[0].length >= 2 && nameWords[0] === famWords[0]) {
    return true;
  }

  // Allow first significant word match only when the upstream family is a single word
  // or when the first two words agree (prevents "Reem Kufi Ink" from matching plain "Reem Kufi"
  // or "Space Mono" from matching "Space Grotesk").
  if (famWords.length === 1 && nameWords[0] && nameWords[0].length >= 4 && nameWords[0] === famWords[0]) {
    return true;
  }
  if (
    famWords.length >= 2 &&
    nameWords.length >= 2 &&
    nameWords[0] === famWords[0] &&
    nameWords[1] === famWords[1]
  ) {
    return true;
  }

  return false;
}
