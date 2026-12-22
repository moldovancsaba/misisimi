import { readFileSync, writeFileSync } from 'node:fs';

// Free finger scrolling for the comic reader.
// Several comic pages are taller than the viewport, so the reader's
// scroll-snap keeps pulling the view back to the start of a page while
// reading. Disable snapping in the built file; the authored source in
// git stays untouched, and hu.html inherits the fix because it is
// generated from index.html right after this step.
const url = new URL('../public/comic/index.html', import.meta.url);
const html = readFileSync(url, 'utf8');

if (!html.includes('id="scroll-fix"')) {
  const style =
    '<style id="scroll-fix">html{scroll-snap-type:none!important}.page{scroll-snap-align:none!important}</style>';
  const end = html.indexOf('</head>');
  if (end < 0) throw new Error('Comic head is missing');
  writeFileSync(url, html.slice(0, end) + style + html.slice(end));
}
