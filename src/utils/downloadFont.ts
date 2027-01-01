import { Font } from '../data/fonts';

/**
 * Extracts the real filename served by the source URL (decoded),
 * so users always receive the file under its actual font filename
 * instead of a misleading renamed alias.
 */
export function getActualFontFilename(font: Font): string {
  try {
    const cleanUrl = font.fontFileUrl.split('?')[0].split('#')[0];
    const lastSegment = cleanUrl.split('/').pop() || '';
    const decoded = decodeURIComponent(lastSegment).trim();
    if (decoded && /\.(ttf|otf|woff2?|ttc)$/i.test(decoded)) {
      return decoded;
    }
  } catch {
    // Fall back to slug + format if URL decoding fails
  }
  const extension = (font.fontFormat || 'ttf').toLowerCase();
  return `${font.slug}.${extension}`;
}

/**
 * Extracts the actual Google/open-source family name from cssFontFamily.
 */
export function getActualFontFamily(font: Font): string {
  const match = font.cssFontFamily.match(/["']([^"']+)["']/);
  return (match ? match[1] : font.cssFontFamily.split(',')[0] || font.name).trim();
}

/**
 * Checks whether the catalog entry name genuinely corresponds to the
 * underlying font file being previewed and downloaded.
 */
export function isVerifiedExactFontMatch(font: Font): boolean {
  const normalize = (s: string) =>
    s
      .toLowerCase()
      .replace(/\[.*?\]/g, '')
      .replace(/-(regular|bold|medium|light|italic|variable).*$/i, '')
      .replace(/\.(ttf|otf|woff2?)$/i, '')
      .replace(/[^a-z0-9]/g, '');

  const actualFileNorm = normalize(getActualFontFilename(font));
  const actualFamNorm = normalize(getActualFontFamily(font));
  const nameNorm = normalize(font.name);

  if (!actualFileNorm || !nameNorm) return false;
  if (nameNorm === actualFamNorm || nameNorm === actualFileNorm) return true;
  if (nameNorm.includes(actualFamNorm) && actualFamNorm.length >= 4) return true;
  if (actualFamNorm.includes(nameNorm) && nameNorm.length >= 4) return true;

  // Allow first significant word match for localized/styled Google font entries
  // (e.g. "Hind Devanagari" -> "Hind", "Vazirmatn Urdu" -> "Vazirmatn")
  const firstWord = font.name.toLowerCase().split(/\s+/)[0].replace(/[^a-z0-9]/g, '');
  if (firstWord.length >= 4 && actualFamNorm.startsWith(firstWord)) {
    return true;
  }

  return false;
}

/**
 * Downloads a font file reliably using its real source filename.
 * Never reports a false "success" message if the HTTP request fails.
 */
export async function downloadFontFile(
  font: Font,
  onNotify?: (message: string) => void
): Promise<boolean> {
  const filename = getActualFontFilename(font);
  const actualFamily = getActualFontFamily(font);
  const exactMatch = isVerifiedExactFontMatch(font);

  if (onNotify) {
    onNotify(
      exactMatch
        ? `Preparing ${filename}...`
        : `Preparing substitute open-source file ${filename} (${actualFamily})...`
    );
  }

  try {
    const response = await fetch(font.fontFileUrl, {
      method: 'GET',
      mode: 'cors',
    });

    if (!response.ok) {
      if (onNotify) {
        onNotify(
          `Download unavailable (HTTP ${response.status}) for ${filename}. Please try again later or report it via Contact Us.`
        );
      }
      return false;
    }

    const blob = await response.blob();
    const blobUrl = window.URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = blobUrl;
    anchor.download = filename;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);

    setTimeout(() => {
      window.URL.revokeObjectURL(blobUrl);
    }, 1500);

    if (onNotify) {
      onNotify(
        exactMatch
          ? `Downloaded ${filename} (${font.fontFormat})`
          : `Downloaded ${filename} (${actualFamily} open-source substitute)`
      );
    }
    return true;
  } catch {
    // CORS or network blocked blob fetch: open direct source link honestly without claiming completion
    try {
      const anchor = document.createElement('a');
      anchor.href = font.fontFileUrl;
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
      if (onNotify) {
        onNotify(`Opened direct source file ${filename} in a new tab.`);
      }
      return true;
    } catch {
      if (onNotify) {
        onNotify(`Could not start download for ${filename}. Please try again.`);
      }
      return false;
    }
  }
}
