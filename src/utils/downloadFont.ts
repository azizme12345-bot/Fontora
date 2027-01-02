import { Font } from '../data/fonts';
import { isExactFontMatch } from './fontMatch';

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
  return isExactFontMatch({
    slug: font.slug,
    name: font.name,
    actualFamily: font.actualFileFamily || getActualFontFamily(font),
    fontFileUrl: font.fontFileUrl,
  });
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
    const candidateUrls = [font.fontFileUrl];
    const ghPrefix = 'https://cdn.jsdelivr.net/gh/google/fonts@main/';
    if (font.fontFileUrl.startsWith(ghPrefix)) {
      candidateUrls.push(
        font.fontFileUrl.replace(ghPrefix, 'https://raw.githubusercontent.com/google/fonts/main/')
      );
    }

    let response: Response | null = null;
    let lastStatus = 0;

    for (const candidateUrl of candidateUrls) {
      try {
        const res = await fetch(candidateUrl, {
          method: 'GET',
          mode: 'cors',
        });
        if (res.ok) {
          response = res;
          break;
        }
        lastStatus = res.status;
      } catch {
        // Try next mirror URL if network/CORS blocked
      }
    }

    if (!response) {
      if (onNotify) {
        onNotify(
          lastStatus
            ? `Download unavailable (HTTP ${lastStatus}) for ${filename}. Please try again later or report it via Contact Us.`
            : `Download unavailable for ${filename}. Please try again later or report it via Contact Us.`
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
