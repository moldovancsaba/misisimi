import { readFileSync, writeFileSync } from 'node:fs';

// One authored comic. Generate the Hungarian entry point with crawler-readable
// metadata, preserving the exact same story, art, translations and calculator.
const source = readFileSync(new URL('../public/comic/index.html', import.meta.url), 'utf8');
const lang = 'hu';
const metadata = JSON.parse(source.match(/<script type="application\/json" id="localized-head">([^<]+)<\/script>/)[1])[lang];
const escape = (value) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const values = {
  description: metadata.description,
  'og:title': metadata.title,
  'og:description': metadata.description,
  'og:url': 'https://www.misisimi.com/' + lang,
  'og:locale': metadata.locale,
  'og:locale:alternate': metadata.alternate,
  'og:image:alt': metadata.imageAlt,
  'twitter:title': metadata.title,
  'twitter:description': metadata.description,
  'twitter:image:alt': metadata.imageAlt,
};
const end = source.indexOf('</head>');
if (end < 0) throw new Error('Comic head is missing');
let head = source.slice(0, end);
head = head.replace('<html lang="en">', '<html lang="hu">')
  .replace(/<title>[^<]+<\/title>/, '<title>' + escape(metadata.title) + '</title>')
  .replace('id="canonical" href="https://www.misisimi.com/en"', 'id="canonical" href="https://www.misisimi.com/hu"');
// The Hungarian edition has its own social preview image (Hungarian cover text).
head = head.replaceAll('https://www.misisimi.com/brand/social-preview.jpg', 'https://www.misisimi.com/brand/social-preview-hu.jpg');
for (const [key, value] of Object.entries(values)) {
  const pattern = new RegExp('(<meta (?:name|property)="' + key + '" content=")[^"]*(")');
  if (!pattern.test(head)) throw new Error('Missing metadata: ' + key);
  head = head.replace(pattern, (_, prefix, suffix) => prefix + escape(value) + suffix);
}
writeFileSync(new URL('../public/comic/hu.html', import.meta.url), head + source.slice(end));
