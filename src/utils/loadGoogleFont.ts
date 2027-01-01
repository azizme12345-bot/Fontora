const ALREADY_PRELOADED = new Set([
  'inter',
  'amiri',
  'noto nastaliq urdu',
  'noto sans arabic',
  'noto sans devanagari',
  'playfair display',
  'poppins',
  'cinzel',
  'reem kufi',
  'cairo',
  'plus jakarta sans',
  'space grotesk',
  'scheherazade new',
  'lateef',
  'gulzar',
]);

const requestedFamilies = new Set<string>();

/**
 * Dynamically injects a Google Fonts stylesheet once per font family
 * so newly added fonts render their true glyph shapes on demand
 * without slowing down initial page load.
 */
export function ensureGoogleFontLoaded(cssFontFamily: string): void {
  if (typeof document === 'undefined' || !cssFontFamily) return;

  const match = cssFontFamily.match(/["']([^"']+)["']/);
  const rawName = (match ? match[1] : cssFontFamily.split(',')[0]).trim();
  const normalized = rawName.toLowerCase();

  if (
    !rawName ||
    normalized === 'serif' ||
    normalized === 'sans-serif' ||
    normalized === 'monospace' ||
    normalized === 'cursive' ||
    normalized === 'system-ui' ||
    ALREADY_PRELOADED.has(normalized) ||
    requestedFamilies.has(normalized)
  ) {
    return;
  }

  requestedFamilies.add(normalized);

  if (document.head.querySelector(`link[data-fontora-dynamic-font="${normalized}"]`)) {
    return;
  }

  const familyQuery = encodeURIComponent(rawName).replace(/%20/g, '+');
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = `https://fonts.googleapis.com/css2?family=${familyQuery}&display=swap`;
  link.setAttribute('data-fontora-dynamic-font', normalized);
  document.head.appendChild(link);
}
