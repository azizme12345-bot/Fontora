import fs from 'fs';
import path from 'path';
import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './src/App.tsx';
import { FONTS_DATA } from './src/data/fonts.ts';
import { TYPOGRAPHY_GUIDES } from './src/data/guides.ts';
import { getActualFontFamily, getActualFontFilename, isVerifiedExactFontMatch } from './src/utils/downloadFont.ts';

const baseUrl = 'https://fontora-ten.vercel.app';

export const CORE_PAGES = [
  { path: '', title: 'Fontora - Multilingual Font Platform & Typography Preview', desc: 'Discover, preview, and download stunning Urdu, Arabic, Hindi, English, and Roman Urdu fonts with live typography customization.', priority: '1.0', changefreq: 'daily' },
  { path: 'guides', title: 'Typography Guides & Multilingual Font Tutorials | Fontora', desc: 'Original guides on Urdu Nastaleeq vs. Naskh, Arabic calligraphy styles, Hindi Devanagari CSS, font licensing, and mobile installation.', priority: '0.95', changefreq: 'weekly' },
  { path: 'compare', title: 'Side-by-Side Font Comparison Tool | Fontora', desc: 'Compare any two Urdu, Arabic, Hindi, or English typefaces simultaneously with synchronized custom text and sizing.', priority: '0.9', changefreq: 'weekly' },
  { path: 'fonts', title: 'All Fonts Directory - Urdu, Arabic, Hindi & English | Fontora', desc: 'Browse 340+ open-source and community typefaces across Urdu, Arabic, Devanagari, and Latin scripts.', priority: '0.9', changefreq: 'daily' },
  { path: 'categories', title: 'Font Categories - Nastaleeq, Naskh, Calligraphy & Display | Fontora', desc: 'Browse fonts categorized by artistic style: Nastaleeq, Naskh, Arabic Calligraphy, Serif, Sans-Serif, and Handwriting.', priority: '0.8', changefreq: 'weekly' },
  { path: 'popular-fonts', title: 'Popular Fonts - Multilingual Typefaces | Fontora', desc: 'Explore popular Urdu Nastaleeq, Arabic, Hindi, and English fonts on Fontora.', priority: '0.9', changefreq: 'daily' },
  { path: 'urdu-fonts', title: 'Urdu Fonts - Nastaleeq, Naskh & Calligraphy Preview | Fontora', desc: 'Preview and download open-source Urdu Nastaleeq, Naskh, and calligraphy fonts including Gulzar, Noto Nastaliq Urdu, Noto Naskh Arabic, and Lateef.', priority: '0.9', changefreq: 'weekly' },
  { path: 'arabic-fonts', title: 'Arabic Fonts - Quranic, Calligraphy & Modern Sans | Fontora', desc: 'Explore open-source Arabic typefaces including Amiri, Cairo, Tajawal, Almarai, Reem Kufi, and Scheherazade New with live preview.', priority: '0.9', changefreq: 'weekly' },
  { path: 'hindi-fonts', title: 'Hindi Devanagari Fonts - Free Download & Live Preview | Fontora', desc: 'Discover open-source Devanagari and Hindi fonts including Noto Sans Devanagari and Poppins for websites, branding, and posters.', priority: '0.8', changefreq: 'weekly' },
  { path: 'english-fonts', title: 'English Fonts - Modern Serif, Sans-Serif & Display | Fontora', desc: 'Preview and download verified open-source English typefaces: Roboto, Inter, Open Sans, Lato, Montserrat, Merriweather, Lora, and Playfair Display.', priority: '0.8', changefreq: 'weekly' },
  { path: 'roman-urdu-fonts', title: 'Roman Urdu Fonts - Stylish Social Media Typography | Fontora', desc: 'Aesthetic, bold, and modern typography tailored for Roman Urdu quotes, Instagram reels, and YouTube thumbnails.', priority: '0.8', changefreq: 'weekly' },
  { path: 'about', title: 'About Us - Fontora Multilingual Typography Platform', desc: 'Learn about Fontora, our interactive multilingual font tester, CSS tools, and open-source licensing standards.', priority: '0.7', changefreq: 'monthly' },
  { path: 'privacy-policy', title: 'Privacy Policy - Google AdSense & User Data | Fontora', desc: "Read Fontora's Privacy Policy covering local storage, log files, third-party CDNs, and Google AdSense cookie disclosures.", priority: '0.6', changefreq: 'monthly' },
  { path: 'terms', title: 'Terms of Service | Fontora', desc: 'Read Fontora Terms of Service, including font licensing rules, acceptable use, advertising disclaimers, and copyright requests.', priority: '0.5', changefreq: 'monthly' },
  { path: 'contact', title: 'Contact Us & Font Submissions | Fontora', desc: 'Get in touch with Fontora for font submissions, designer attribution updates, DMCA inquiries, or technical feedback.', priority: '0.7', changefreq: 'monthly' },
  { path: 'favorites', title: 'My Saved Fonts - Fontora Collection', desc: 'View and test your saved collection of favorite Urdu, Arabic, and English typefaces.', priority: '0.5', changefreq: 'weekly', excludeFromSitemap: true, robots: 'noindex, nofollow' }
];

const NON_INDEXABLE_ROUTES = new Set(['favorites', 'profile', 'settings']);
const PUBLIC_SITEMAP_PAGES = CORE_PAGES.filter(
  (page) => !page.excludeFromSitemap && !NON_INDEXABLE_ROUTES.has(page.path)
);

const seenFontSlugs = new Set();
const VALID_FONTS = FONTS_DATA.filter((font) => {
  const slug = typeof font?.slug === 'string' ? font.slug.trim() : '';
  const name = typeof font?.name === 'string' ? font.name.trim() : '';
  if (!slug || !name || seenFontSlugs.has(slug)) {
    return false;
  }
  seenFontSlugs.add(slug);
  return true;
});

// Select one single canonical primary font per unique fontFileUrl for sitemap & indexing.
// Always prefer verified exact-match font records ahead of substitute/alias entries.
const PRIMARY_FONT_BY_URL = new Map();
[...VALID_FONTS]
  .sort((a, b) => {
    const aExact = isVerifiedExactFontMatch(a) ? 1 : 0;
    const bExact = isVerifiedExactFontMatch(b) ? 1 : 0;
    if (aExact !== bExact) return bExact - aExact;
    return b.popularity - a.popularity;
  })
  .forEach((font) => {
    if (!PRIMARY_FONT_BY_URL.has(font.fontFileUrl)) {
      PRIMARY_FONT_BY_URL.set(font.fontFileUrl, font);
    }
  });
const CANONICAL_SITEMAP_FONTS = Array.from(PRIMARY_FONT_BY_URL.values());

const today = new Date().toISOString().split('T')[0];

const escapeXml = (str) =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

const escapeAttr = (str) =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

// 1. Generate Sitemap XML (public routes and valid font pages only)
let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;

PUBLIC_SITEMAP_PAGES.forEach(page => {
  const url = page.path ? `${baseUrl}/${page.path}` : `${baseUrl}/`;
  xml += `  <url>\n`;
  xml += `    <loc>${escapeXml(url)}</loc>\n`;
  xml += `    <lastmod>${today}</lastmod>\n`;
  xml += `    <changefreq>${page.changefreq}</changefreq>\n`;
  xml += `    <priority>${page.priority}</priority>\n`;
  xml += `  </url>\n`;
});

TYPOGRAPHY_GUIDES.forEach(guide => {
  const url = `${baseUrl}/guides/${guide.slug}`;
  xml += `  <url>\n`;
  xml += `    <loc>${escapeXml(url)}</loc>\n`;
  xml += `    <lastmod>${guide.updatedDate || today}</lastmod>\n`;
  xml += `    <changefreq>monthly</changefreq>\n`;
  xml += `    <priority>0.9</priority>\n`;
  xml += `  </url>\n`;
});

CANONICAL_SITEMAP_FONTS.forEach(font => {
  const url = `${baseUrl}/fonts/${font.slug}`;
  xml += `  <url>\n`;
  xml += `    <loc>${escapeXml(url)}</loc>\n`;
  xml += `    <lastmod>${today}</lastmod>\n`;
  xml += `    <changefreq>weekly</changefreq>\n`;
  xml += `    <priority>0.75</priority>\n`;
  xml += `  </url>\n`;
});

xml += `</urlset>\n`;

const robots = `User-agent: *
Allow: /
Sitemap: ${baseUrl}/sitemap.xml
`;

const publicDir = path.resolve('public');
if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
}
fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), xml);
fs.writeFileSync(path.join(publicDir, 'robots.txt'), robots);

// 2. Prerender Static HTML for Every Route in dist/
const distDir = path.resolve('dist');
if (fs.existsSync(distDir)) {
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), xml);
  fs.writeFileSync(path.join(distDir, 'robots.txt'), robots);

  const templatePath = path.join(distDir, 'index.html');
  if (fs.existsSync(templatePath)) {
    const template = fs.readFileSync(templatePath, 'utf8');

    const renderAndSave = (
      routePath,
      title,
      desc,
      canonical,
      robotsMeta = 'index, follow',
      extraJsonLd = null,
      customFilePath = null
    ) => {
      global.window = {
        location: { pathname: routePath ? `/${routePath}` : '/' },
        addEventListener: () => {},
        removeEventListener: () => {},
        history: { pushState: () => {} },
        scrollTo: () => {}
      };

      let capturedTitle = title;
      let capturedDesc = desc;
      let capturedCanonical = canonical;

      global.document = {
        title: '',
        querySelector: (selector) => {
          if (selector === 'meta[name="description"]') {
            return { setAttribute: (k, v) => { capturedDesc = v; } };
          }
          if (selector === 'meta[property="og:title"]') {
            return { setAttribute: (k, v) => { capturedTitle = v; } };
          }
          if (selector === 'meta[property="og:description"]') {
            return { setAttribute: (k, v) => { capturedDesc = v; } };
          }
          if (selector === 'link[rel="canonical"]') {
            return { setAttribute: (k, v) => { capturedCanonical = v; } };
          }
          return null;
        },
        documentElement: { classList: { add: () => {}, remove: () => {} } }
      };

      let appHtml = '';
      try {
        let activeRoute = routePath === '' ? 'home' : routePath;
        if (routePath === '404') {
          activeRoute = 'not-found';
        } else if (routePath.startsWith('fonts/')) {
          activeRoute = 'font-detail';
        } else if (routePath.startsWith('guides/')) {
          activeRoute = 'guide-detail';
        }
        appHtml = renderToString(React.createElement(App, { initialRoute: activeRoute }));
      } catch (err) {
        console.warn(`SSR render warning for ${routePath}:`, err.message);
      }

      const safeTitle = escapeAttr(capturedTitle);
      const safeDesc = escapeAttr(capturedDesc);
      const safeCanonical = escapeAttr(capturedCanonical);

      let html = template
        .replace(/<title>.*?<\/title>/, `<title>${safeTitle}</title>`)
        .replace(/<meta name="description" content=".*?"\s*\/?>/, `<meta name="description" content="${safeDesc}" />`)
        .replace(/<meta name="robots" content=".*?"\s*\/?>/, `<meta name="robots" content="${robotsMeta}" />`)
        .replace(/<link rel="canonical" href=".*?"\s*\/?>/, `<link rel="canonical" href="${safeCanonical}" />`)
        .replace(/<meta property="og:title" content=".*?"\s*\/?>/, `<meta property="og:title" content="${safeTitle}" />`)
        .replace(/<meta property="og:description" content=".*?"\s*\/?>/, `<meta property="og:description" content="${safeDesc}" />`)
        .replace(/<meta property="og:url" content=".*?"\s*\/?>/, `<meta property="og:url" content="${safeCanonical}" />`)
        .replace(/<meta name="twitter:title" content=".*?"\s*\/?>/, `<meta name="twitter:title" content="${safeTitle}" />`)
        .replace(/<meta name="twitter:description" content=".*?"\s*\/?>/, `<meta name="twitter:description" content="${safeDesc}" />`)
        .replace(/<div id="root">.*?<\/div>/, `<div id="root">${appHtml}</div>`)
        .replace(/<div id="root"><\/div>/, `<div id="root">${appHtml}</div>`);

      if (extraJsonLd) {
        const jsonLdString = JSON.stringify(extraJsonLd).replace(/</g, '\\u003c');
        html = html.replace(
          '</head>',
          `  <script type="application/ld+json">${jsonLdString}</script>\n  </head>`
        );
      }

      if (customFilePath) {
        fs.writeFileSync(path.join(distDir, customFilePath), html);
        return;
      }

      let targetDir = distDir;
      if (routePath !== '') {
        targetDir = path.join(distDir, routePath);
      }
      if (!fs.existsSync(targetDir)) {
        fs.mkdirSync(targetDir, { recursive: true });
      }
      fs.writeFileSync(path.join(targetDir, 'index.html'), html);
    };

    const HOME_FAQ_SCHEMA = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Are fonts on Fontora free for commercial use?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Many fonts here use open-source licenses such as SIL OFL or Apache 2.0, which allow free personal and commercial work. Always check the license badge on the font page before publishing.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can I preview my own text before downloading?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Enter any phrase in the preview bar above or open any font page to inspect sizes, weights, and full appearance immediately without installing anything first.',
          },
        },
        {
          '@type': 'Question',
          name: 'How do I install a downloaded font?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Open the downloaded file on Windows and click Install, or double-click on macOS to add it via Font Book. Mobile editors like PixelLab and CapCut let you import the file directly from your downloads folder.',
          },
        },
        {
          '@type': 'Question',
          name: 'Do I need an account to save or download fonts?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'No sign-up is required. You can browse, compare, save favorites right in your browser, and download any font file immediately at no cost.',
          },
        },
      ],
    };

    // Prerender core pages
    CORE_PAGES.forEach(page => {
      const canonical = page.path ? `${baseUrl}/${page.path}` : `${baseUrl}/`;
      const extraSchema = page.path === '' ? HOME_FAQ_SCHEMA : null;
      renderAndSave(page.path, page.title, page.desc, canonical, page.robots || 'index, follow', extraSchema);
    });

    // Prerender original typography guides with Article + BreadcrumbList schema
    TYPOGRAPHY_GUIDES.forEach(guide => {
      const routePath = `guides/${guide.slug}`;
      const title = `${guide.title} | Fontora`;
      const desc = guide.metaDescription;
      const canonical = `${baseUrl}/guides/${guide.slug}`;
      const guideSchema = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
              { '@type': 'ListItem', position: 2, name: 'Typography Guides', item: `${baseUrl}/guides` },
              { '@type': 'ListItem', position: 3, name: guide.shortTitle || guide.title, item: canonical },
            ],
          },
          {
            '@type': 'Article',
            headline: guide.title,
            description: guide.metaDescription,
            datePublished: guide.publishedDate || today,
            dateModified: guide.updatedDate || today,
            author: { '@type': 'Organization', name: 'Fontora Editorial Team' },
            publisher: { '@id': `${baseUrl}/#organization` },
            mainEntityOfPage: canonical,
            image: `${baseUrl}/logo-512.png`,
          },
        ],
      };
      renderAndSave(routePath, title, desc, canonical, 'index, follow', guideSchema);
    });

    // Prerender font detail pages (canonical + index + schema only for unique primary font files)
    VALID_FONTS.forEach(font => {
      const routePath = `fonts/${font.slug}`;
      const primary = PRIMARY_FONT_BY_URL.get(font.fontFileUrl) || font;
      const canonical = `${baseUrl}/fonts/${primary.slug}`;
      const isPrimary = primary.slug === font.slug;
      const robots = isPrimary ? 'index, follow' : 'noindex, follow';
      const isExactMatch = isVerifiedExactFontMatch(font);
      const actualFamily = getActualFontFamily(font);
      const actualFilename = getActualFontFilename(font);
      const title = isExactMatch
        ? `${font.name} - Free Download & Live Preview | Fontora`
        : `${font.name} (${actualFamily} Substitute) - Preview | Fontora`;
      const desc = isExactMatch
        ? font.description
        : `${font.name} preview page. Serves the open-source substitute font ${actualFamily} (${actualFilename}, ${font.fileSize}) under the ${font.license}.`;
      const fontSchema = isPrimary
        ? {
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'BreadcrumbList',
                itemListElement: [
                  { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
                  { '@type': 'ListItem', position: 2, name: 'Fonts', item: `${baseUrl}/fonts` },
                  { '@type': 'ListItem', position: 3, name: font.name, item: canonical },
                ],
              },
              {
                '@type': 'SoftwareApplication',
                name: isExactMatch ? font.name : actualFamily,
                ...(isExactMatch ? {} : { alternateName: font.name }),
                applicationCategory: 'DesignApplication',
                operatingSystem: 'Windows, macOS, Linux, Android, iOS',
                description: isExactMatch
                  ? font.description
                  : `${font.description} Note: This page serves the open-source substitute font ${actualFamily} (${actualFilename}).`,
                url: canonical,
                ...(isExactMatch ? { creator: { '@type': 'Organization', name: font.designer } } : {}),
                license: font.license,
                offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
              },
            ],
          }
        : null;
      renderAndSave(routePath, title, desc, canonical, robots, fontSchema);
    });

    // Emit dedicated 404.html (noindex, nofollow)
    renderAndSave(
      '404',
      'Page Not Found (404) | Fontora',
      'The requested page could not be found on Fontora.',
      `${baseUrl}/`,
      'noindex, nofollow',
      null,
      '404.html'
    );

    console.log(`Successfully prerendered ${CORE_PAGES.length} core pages, ${TYPOGRAPHY_GUIDES.length} typography guides, and ${VALID_FONTS.length} font pages into dist/`);
  }
}

console.log(`Sitemap generated with ${PUBLIC_SITEMAP_PAGES.length + TYPOGRAPHY_GUIDES.length + CANONICAL_SITEMAP_FONTS.length} high-value URLs (${VALID_FONTS.length - CANONICAL_SITEMAP_FONTS.length} duplicate-file font aliases set to noindex, follow).`);
