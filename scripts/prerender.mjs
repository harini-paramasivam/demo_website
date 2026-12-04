import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const distDir = path.join(projectRoot, 'dist');
const templatePath = path.join(distDir, 'index.html');

if (!fs.existsSync(templatePath)) {
  console.error('Error: dist/index.html not found. Run "vite build" first.');
  process.exit(1);
}

const templateHtml = fs.readFileSync(templatePath, 'utf8');

const { ALL_ROUTES_SEO } = await import(
  `file:///${projectRoot.replace(/\\/g, '/')}/src/data/seoMetadata.js`
);
const { getSchemaGraphForPath } = await import(
  `file:///${projectRoot.replace(/\\/g, '/')}/src/data/schemaGraph.js`
);

function escAttr(str = '') {
  return String(str).replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}

function escHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function renderHtmlForSeo(route, seo) {
  let html = templateHtml;

  // Title
  html = html.replace(
    /<title>[\s\S]*?<\/title>/,
    `<title>${escHtml(seo.title)}</title>`
  );

  // Meta description
  html = html.replace(
    /<meta name="description" content="[\s\S]*?"\s*\/?>/,
    `<meta name="description" content="${escAttr(seo.description)}" />`
  );

  // Meta keywords (omit when null/empty, e.g., 404)
  if (seo.keywords) {
    html = html.replace(
      /<meta name="keywords" content="[\s\S]*?"\s*\/?>/,
      `<meta name="keywords" content="${escAttr(seo.keywords)}" />`
    );
  } else {
    html = html.replace(/\s*<meta name="keywords" content="[\s\S]*?"\s*\/?>/, '');
  }

  // Meta robots
  html = html.replace(
    /<meta name="robots" content="[\s\S]*?"\s*\/?>/,
    `<meta name="robots" content="${escAttr(seo.robots || 'index, follow')}" />`
  );

  // Canonical (remove completely when canonical is null, e.g., 404)
  if (seo.canonical) {
    html = html.replace(
      /<link rel="canonical" href="[\s\S]*?"\s*\/?>/,
      `<link rel="canonical" href="${escAttr(seo.canonical)}" />`
    );
  } else {
    html = html.replace(/\s*<link rel="canonical" href="[\s\S]*?"\s*\/?>/, '');
  }

  // Open Graph tags
  html = html.replace(
    /<meta property="og:type" content="[\s\S]*?"\s*\/?>/,
    `<meta property="og:type" content="${escAttr(seo.ogType || 'website')}" />`
  );
  html = html.replace(
    /<meta property="og:title" content="[\s\S]*?"\s*\/?>/,
    `<meta property="og:title" content="${escAttr(seo.ogTitle)}" />`
  );
  html = html.replace(
    /<meta property="og:description" content="[\s\S]*?"\s*\/?>/,
    `<meta property="og:description" content="${escAttr(seo.ogDescription)}" />`
  );
  html = html.replace(
    /<meta property="og:url" content="[\s\S]*?"\s*\/?>/,
    `<meta property="og:url" content="${escAttr(seo.ogUrl)}" />`
  );
  html = html.replace(
    /<meta property="og:image" content="[\s\S]*?"\s*\/?>/,
    `<meta property="og:image" content="${escAttr(seo.ogImage)}" />`
  );
  html = html.replace(
    /<meta property="og:image:alt" content="[\s\S]*?"\s*\/?>/,
    `<meta property="og:image:alt" content="${escAttr(seo.ogImageAlt)}" />`
  );
  html = html.replace(
    /<meta property="og:site_name" content="[\s\S]*?"\s*\/?>/,
    `<meta property="og:site_name" content="${escAttr(seo.ogSiteName || 'Velvora Solutions')}" />`
  );
  html = html.replace(
    /<meta property="og:locale" content="[\s\S]*?"\s*\/?>/,
    `<meta property="og:locale" content="${escAttr(seo.ogLocale || 'en_US')}" />`
  );

  // Twitter tags
  html = html.replace(
    /<meta name="twitter:card" content="[\s\S]*?"\s*\/?>/,
    `<meta name="twitter:card" content="${escAttr(seo.twitterCard || 'summary_large_image')}" />`
  );
  html = html.replace(
    /<meta name="twitter:title" content="[\s\S]*?"\s*\/?>/,
    `<meta name="twitter:title" content="${escAttr(seo.twitterTitle)}" />`
  );
  html = html.replace(
    /<meta name="twitter:description" content="[\s\S]*?"\s*\/?>/,
    `<meta name="twitter:description" content="${escAttr(seo.twitterDescription)}" />`
  );
  html = html.replace(
    /<meta name="twitter:image" content="[\s\S]*?"\s*\/?>/,
    `<meta name="twitter:image" content="${escAttr(seo.twitterImage)}" />`
  );

  // Unified page-specific JSON-LD @graph
  const schemaJson = JSON.stringify(getSchemaGraphForPath(route, seo)).replace(/<\/script>/gi, '<\\/script>');
  html = html.replace(
    /<script id="velvora-schema-graph" type="application\/ld\+json">[\s\S]*?<\/script>/,
    `<script id="velvora-schema-graph" type="application/ld+json">${schemaJson}</script>`
  );

  // Semantic initial H1 & description shell inside #root for raw HTML crawlers
  // React 18 createRoot().render() replaces #root contents cleanly on mount.
  const initialShell = `<div id="root"><main style="background:#040711;color:#f8fafc;min-height:100vh;padding:4rem 1.5rem;font-family:Inter,sans-serif"><div style="max-width:960px;margin:0 auto"><h1>${escHtml(seo.h1)}</h1><p style="color:#94a3b8;font-size:1.125rem;line-height:1.6">${escHtml(seo.description)}</p></div></main></div>`;
  html = html.replace(/<div id="root"><\/div>/, initialShell);

  return html;
}

const routeEntries = Object.entries(ALL_ROUTES_SEO);
console.log(`Prerendering ${routeEntries.length} routes into dist/...`);

let count = 0;
for (const [route, seo] of routeEntries) {
  const html = renderHtmlForSeo(route, seo);
  if (route === '/') {
    fs.writeFileSync(templatePath, html, 'utf8');
  } else {
    const targetDir = path.join(distDir, route.replace(/^\//, ''));
    fs.mkdirSync(targetDir, { recursive: true });
    fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf8');
  }
  count++;
}

// Generate dist/404.html for real server-level HTTP 404 responses
const notFoundHtml = renderHtmlForSeo('/404', ALL_ROUTES_SEO['/404']);
fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf8');

console.log(`Successfully generated ${count} static HTML route files + dist/404.html.`);
