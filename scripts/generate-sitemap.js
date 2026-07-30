import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DOMAIN = 'https://albasti.qzz.io';

const staticRoutes = [
  '',
  '/tools',
  '/category/developer',
  '/category/finance',
  '/category/ai',
  '/about',
  '/privacy',
  '/terms',
  '/contact',
  '/disclaimer'
];

// Tool slugs
const toolSlugs = [
  'json-formatter', 'jwt-decoder', 'base64-encode', 'base64-decode',
  'url-encoder', 'url-decoder', 'uuid-generator', 'password-generator',
  'hash-generator', 'cron-expression-generator', 'unix-timestamp-converter',
  'color-converter', 'regex-tester', 'case-converter', 'word-counter',
  'text-diff-checker', 'csv-to-json', 'json-to-csv', 'sql-formatter',
  'yaml-formatter', 'gst-calculator', 'emi-calculator', 'compound-interest-calculator',
  'currency-converter', 'token-estimator', 'prompt-generator', 'markdown-preview'
];

const generateSitemap = () => {
  const currentDate = new Date().toISOString().split('T')[0];

  let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
  xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;

  // Add static routes
  staticRoutes.forEach((route) => {
    xml += `  <url>\n`;
    xml += `    <loc>${DOMAIN}${route}</loc>\n`;
    xml += `    <lastmod>${currentDate}</lastmod>\n`;
    xml += `    <changefreq>${route === '' ? 'daily' : 'weekly'}</changefreq>\n`;
    xml += `    <priority>${route === '' ? '1.0' : '0.8'}</priority>\n`;
    xml += `  </url>\n`;
  });

  // Add tool routes
  toolSlugs.forEach((slug) => {
    xml += `  <url>\n`;
    xml += `    <loc>${DOMAIN}/tools/${slug}</loc>\n`;
    xml += `    <lastmod>${currentDate}</lastmod>\n`;
    xml += `    <changefreq>weekly</changefreq>\n`;
    xml += `    <priority>0.9</priority>\n`;
    xml += `  </url>\n`;
  });

  xml += `</urlset>\n`;

  const outputPath = path.join(__dirname, '../public/sitemap.xml');
  fs.writeFileSync(outputPath, xml, 'utf8');
  console.log(`Successfully generated sitemap with ${staticRoutes.length + toolSlugs.length} URLs at ${outputPath}`);
};

generateSitemap();
