import { readFileSync, writeFileSync } from 'node:fs';

// Build-time fixes applied to the built comic file only; the authored
// source in git stays untouched, and hu.html inherits everything
// because it is generated from index.html right after this step.
//
// 1. Free finger scrolling: several comic pages are taller than the
//    viewport, so scroll-snap keeps pulling the view back to a page
//    start while reading. Snapping is disabled.
// 2. Pricing links where pricing is relevant: a "Pricing" link next
//    to the FAQ button in the contact row, a pricing entry in the FAQ
//    itself (both languages), so /pricing is reachable from the comic.
// 3. FAQ dialog: the Close button overlapped the "Straight answers."
//    heading; the heading now keeps clear of it.
const url = new URL('../public/comic/index.html', import.meta.url);
let html = readFileSync(url, 'utf8');

function inject(anchor, replacement) {
  if (!html.includes(anchor)) throw new Error('Comic anchor missing: ' + anchor.slice(0, 60));
  html = html.replace(anchor, replacement);
}

if (!html.includes('id="scroll-fix"')) {
  const style =
    '<style id="scroll-fix">' +
    'html{scroll-snap-type:none!important}' +
    '.page{scroll-snap-align:none!important}' +
    'dialog h2{margin-right:150px!important}' +
    '</style>';
  const end = html.indexOf('</head>');
  if (end < 0) throw new Error('Comic head is missing');
  html = html.slice(0, end) + style + html.slice(end);
}

if (!html.includes('data-i18n="pricingBtn"')) {
  inject(
    '<button type="button" class="faq-open" id="faqOpen" data-i18n="faqBtn">Straight answers / FAQ</button>',
    '<button type="button" class="faq-open" id="faqOpen" data-i18n="faqBtn">Straight answers / FAQ</button><a class="faq-open" href="/pricing" data-i18n="pricingBtn">Pricing</a>'
  );
  inject(
    "faqBtn:'Straight answers / FAQ',",
    "faqBtn:'Straight answers / FAQ',pricingBtn:'Pricing',"
  );
  inject(
    "faqBtn:'Egyenes válaszok / GYIK',",
    "faqBtn:'Egyenes válaszok / GYIK',pricingBtn:'Árazás',"
  );
  inject(
    'that is what we recommend.\']]',
    'that is what we recommend.\'],[\'What does it cost?\',\'The 48-hour diagnostic is a fixed €750, credited toward your build. Builds start from €2,900 with a fixed quote, and keeping the system running starts at €390 a month. All prices are on the pricing page: misisimi.com/pricing\']]'
  );
  inject(
    'azt javasoljuk.\']]',
    'azt javasoljuk.\'],[\'Mennyibe kerül?\',\'A 48 órás diagnózis fix 750 €, ami levonódik a megvalósítás árából. A megvalósítás 2 900 €-tól indul fix árajánlattal, az üzemeltetés 390 €/hótól. Minden ár az árazási oldalon: misisimi.com/pricing\']]'
  );
}

writeFileSync(url, html);
