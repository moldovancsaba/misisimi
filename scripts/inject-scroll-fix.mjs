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
// 4. Layout and wording fixes reported by Csaba (2026-12-22):
//    a. Hungarian section labels are page numbers, not issue numbers
//       (one webpage = one issue; a section inside it = one page), so
//       the four HU story labels read "#0X. oldal", not "#0X. szám".
//       The cover stamp (issueStamp) stays "szám": that one IS the
//       issue number of the whole comic.
//    b. The HU story-4 heading "A kristálygömb" is a single long word
//       that overflowed its paper box at the EN heading size; HU
//       headings get a smaller size so the word fits the box.
//    c. Speech-bubble tails now inherit the bubble's own background.
//       Csaba's back-cover bubble is pale lavender while its tail
//       stayed paper-cream, so the tail looked like a stray sticker
//       stuck on the border; Misi's bubble matched and looked right.
//    d. Portrait phones: the payoff numbers sit too close under the
//       slanted black band at the top of the result band and the
//       band cuts into the first digit (seen on Csaba's phone in the
//       DOOMED edition). The result band gets clear air above it and
//       the numbers start further right in the stacked layout.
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

if (!html.includes('id="layout-fixes"')) {
  const style =
    '<style id="layout-fixes">' +
    'html[lang="hu"] .issue-heading{font-size:clamp(21px,3.8vmin,60px)!important}' +
    '.speech::after{background:inherit!important}' +
    '@media(max-aspect-ratio:6/5){.value-result{margin-top:clamp(16px,3.5vh,34px)!important;padding-left:clamp(14px,4vw,30px)!important}}' +
    '</style>';
  const end = html.indexOf('</head>');
  if (end < 0) throw new Error('Comic head is missing');
  html = html.slice(0, end) + style + html.slice(end);
  for (const n of ['01', '02', '03', '04']) {
    inject("label:'#" + n + ". szám ·", "label:'#" + n + ". oldal ·");
  }
}

if (!html.includes('id="archive-link"')) {
  inject('<nav class="reader-tools" aria-label="Reader controls">', '<nav class="reader-tools" aria-label="Reader controls"><a id="archive-link" class="issue-archive" href="/issues" data-i18n="archiveBtn">Issues</a>');
  inject("faqBtn:'Straight answers / FAQ',", "faqBtn:'Straight answers / FAQ',archiveBtn:'Issues',");
  inject("faqBtn:'Egyenes válaszok / GYIK',", "faqBtn:'Egyenes válaszok / GYIK',archiveBtn:'Számok',");
  inject('</head>', '<style>.issue-archive{display:grid;place-items:center;min-height:30px;padding:3px 7px;background:var(--paper);color:var(--ink);border:2px solid var(--ink);box-shadow:3px 3px var(--ink);font-size:11px;font-weight:800;text-decoration:none;white-space:nowrap}.issue-archive:hover{background:var(--yellow)}@media(max-width:370px){.reader-tools{gap:3px}.issue-archive{font-size:10px;padding:3px 4px}}</style></head>');
}

if (!html.includes('/* locale-safe-links */')) {
  inject('function applyLanguageRoute(code,changeRoute){', 'function applyLanguageRoute(code,changeRoute){\n /* locale-safe-links */\n if (!["/doomed","/issue/2"].includes(location.pathname)) { document.querySelector(".reader-tools").setAttribute("aria-label",code==="hu"?"Olvasás vezérlése":"Reader controls"); const coverArt=document.querySelector(".cover-art"); if(coverArt)coverArt.setAttribute("aria-label",code==="hu"?"Misi és Csaba a képregényborítón":"Misi and Csaba face one another on the comic cover"); const closingLogo=document.querySelector(".closing-logo"); if(closingLogo)closingLogo.alt=code==="hu"?"Misisimi logó":"Approved misisimi logo"; document.querySelectorAll(\'a[href="/issues"],a[href="/issues/hu"]\').forEach(e=>e.href=code==="hu"?"/issues/hu":"/issues"); document.querySelectorAll(\'a[href="/pricing"],a[href="/pricing?lang=hu"]\').forEach(e=>e.href=code==="hu"?"/pricing?lang=hu":"/pricing"); if(changeRoute && /^\\/issue\\/1(?:\\/hu)?\\/?$/.test(location.pathname)) history.replaceState(null,"",code==="hu"?"/issue/1/hu":"/issue/1"); }'.replaceAll('\\\\','\\'));
}
writeFileSync(url, html);

// Pricing already has complete EN/HU copy. Keep the selected language and send
// every return action to the latest issue rather than the original comic.
const pricingFile=new URL('../public/pricing.html',import.meta.url);
let pricing=readFileSync(pricingFile,'utf8');
if(!pricing.includes('/* edition-language-links */')){
 const registry=JSON.parse(readFileSync(new URL('../comic-issues.json',import.meta.url),'utf8'));
 const latest=registry.filter(i=>i.status==='published').sort((a,b)=>b.published.localeCompare(a.published)||b.number-a.number)[0];
 const en='/issue/'+latest.number,hu=latest.languages.includes('hu')?(latest.number===1?'/hu':en+'/hu'):en;
 const marker='  document.documentElement.lang=l;';
 if(!pricing.includes(marker))throw Error('Missing pricing locale anchor');
 pricing=pricing.replace(marker,marker+ '\n  /* edition-language-links */\n  document.title=l==="hu"?"Árazás | MISISIMI":"Pricing | MISISIMI"; document.querySelector(".lang").setAttribute("aria-label",l==="hu"?"Nyelv":"Language"); const target=l==="hu"?'+JSON.stringify(hu)+':'+JSON.stringify(en)+'; document.querySelectorAll(\'a[href="/en"],a[data-i18n="back"],a[data-i18n="cta"],a[data-i18n="ghost"],a[data-i18n="faqLink"]\').forEach(e=>e.href=target+ (["cta","faqLink"].includes(e.dataset.i18n)?"#booking":"")); document.querySelectorAll(\'a[data-i18n="pricingLink"]\').forEach(e=>e.href=l==="hu"?"/pricing?lang=hu":"/pricing"); const next=new URL(location.href); if(l==="hu")next.searchParams.set("lang","hu");else next.searchParams.delete("lang"); history.replaceState(null,"",next.pathname+next.search+next.hash);');
 pricing=pricing.replace('if(new URLSearchParams(location.search).get("lang")==="hu")setLang("hu");','setLang(new URLSearchParams(location.search).get("lang")==="hu"?"hu":"en");');
 // The initial logo is also a return link, even when the language is switched repeatedly.
 pricing=pricing.replace('a[href="/en"],a[data-i18n="back"]','a[href="/en"],a[href="'+en+'"],a[href="'+hu+'"],a[data-i18n="back"]');
 writeFileSync(pricingFile,pricing);
}

