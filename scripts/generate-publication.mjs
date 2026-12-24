import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import prices from './pricing-copy.mjs';
import { prepareSequentialTemplate } from './sequential-template.mjs';

const root = new URL('../', import.meta.url);
const read = path => readFileSync(new URL(path, root), 'utf8');
const registry = JSON.parse(read('comic-issues.json'));
const published = registry.filter(issue => issue.status === 'published')
  .sort((a, b) => b.published.localeCompare(a.published) || b.number - a.number);
const languages = ['en', 'hu'];
const origin = 'https://www.misisimi.com';
const output = new URL('public/publication/', root);
const escape = text => String(text).replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[char]);
const local = (language, en, hu) => language === 'hu' ? hu : en;
const url = path => origin + path;
const archivePath = language => local(language, '/issues', '/issues/hu');
const pricePath = (language, doomed = false) => '/pricing' + (doomed ? '/doomed' : '') + local(language, '', '/hu');
const request = language => local(language, 'Request a 48-hour diagnostic', 'Kérj 48 órás diagnosztikát');
const timing = language => local(language,
  'The 48 hours start once we agree on the scope and receive the materials we need.',
  'A 48 óra akkor indul, amikor megállapodtunk a feladat terjedelméről, és megkaptuk a szükséges anyagokat.');
const draft = language => local(language,
  'This opens an email draft to hello@misisimi.com. Send it from your email app to submit the request.',
  'A gomb megnyit egy e-mail-piszkozatot a hello@misisimi.com címre. A megkeresés elküldéséhez küldd el a levelet a levelezőprogramodból.');

const editionPaths = new Set();
if (!published.length || new Set(registry.map(issue => issue.number)).size !== registry.length) {
  throw new Error('The publication needs unique issue numbers and at least one published issue.');
}
for (const issue of published) {
  for (const language of issue.languages) {
    const edition = issue.editions[language];
    if (!edition || !edition.social || !existsSync(new URL('public' + edition.cover, root))) {
      throw new Error(`Missing publication assets for issue ${issue.number} (${language}).`);
    }
    for (const path of [edition.path, ...edition.aliases]) {
      if (editionPaths.has(path)) throw new Error(`Duplicate issue route ${path}.`);
      editionPaths.add(path);
    }
  }
}

function titleOf(issue, language) {
  return local(language, issue.title, issue.titleHu ?? issue.title);
}

function descriptionOf(issue, language) {
  return local(language, issue.description, issue.descriptionHu ?? issue.description);
}

function metadata({ language, title, description, canonical, alternates, social, indexable = true }) {
  const values = {
    'og:type': 'website', 'og:site_name': 'misisimi', 'og:title': title,
    'og:description': description, 'og:url': url(canonical),
    'og:locale': local(language, 'en_GB', 'hu_HU'), 'og:image': url(social),
    'og:image:secure_url': url(social), 'og:image:type': 'image/jpeg',
    'og:image:width': '1200', 'og:image:height': '630', 'og:image:alt': title,
    'twitter:card': 'summary_large_image', 'twitter:title': title,
    'twitter:description': description, 'twitter:image': url(social), 'twitter:image:alt': title,
  };
  if (alternates.length > 1) values['og:locale:alternate'] = local(language, 'hu_HU', 'en_GB');
  return `<title>${escape(title)}</title>
<meta name="description" content="${escape(description)}">
<link rel="canonical" href="${url(canonical)}">
${alternates.map(([code, path]) => `<link rel="alternate" hreflang="${code}" href="${url(path)}">`).join('\n')}
${alternates.length > 1 ? `<link rel="alternate" hreflang="x-default" href="${url(alternates[0][1])}">` : ''}
${Object.entries(values).map(([name, value]) => `<meta ${name.startsWith('og:') ? 'property' : 'name'}="${name}" content="${escape(value)}">`).join('\n')}
${indexable ? '' : '<meta name="robots" content="noindex, nofollow">'}`;
}

function replaceHead(source, language, meta, additions = '') {
  return source.replace(/<html lang="[^"]+"/, `<html lang="${language}"`)
    .replace(/<head>[\s\S]*?<\/head>/, head => {
      const remaining = head
        .replace(/<title>[\s\S]*?<\/title>/, '')
        .replace(/<link rel="(?:canonical|alternate)"[^>]*>/g, '')
        .replace(/<meta (?:name|property)="(?:description|robots|og:[^"]+|twitter:[^"]+)"[^>]*>/g, '')
        .replace('<head>', '').replace('</head>', '');
      return `<head>${remaining}\n${meta}\n${additions}</head>`;
    });
}

const issueAlternates = issue => issue.languages.map(language => [language, issue.editions[language].path]);
const latest = language => published.find(issue => issue.languages.includes(language));
const pricingLink = (issue, language) => pricePath(language, issue.theme === 'doomed') + '?from=' + issue.number;

function toolbar(issue, language) {
  const branching = issue.format === 'gamebook';
  const previous = branching ? local(language, 'Previous decision', 'Előző döntés') : local(language, 'Previous page', 'Előző oldal');
  const next = branching ? local(language, 'Start story', 'Történet indítása') : local(language, 'Next page', 'Következő oldal');
  return `<nav class="publication-nav" aria-label="${local(language,'Reader controls','Olvasó vezérlők')}">
    <a class="reader-link" href="${archivePath(language)}">${local(language,'Issues','Számok')}</a>
    <div class="pager"><button type="button" id="prev" aria-label="${previous}" disabled>‹</button><output id="position" aria-live="polite">${branching ? local(language,'COVER','BORÍTÓ') : '01/07'}</output><button type="button" id="next" aria-label="${next}">›</button></div>
    <a class="reader-link" href="${pricingLink(issue,language)}">${local(language,'Pricing','Árazás')}</a>
    <a class="reader-link request-link" href="#booking">${local(language,'Diagnostic','Diagnosztika')}</a>
    <div class="reader-language lang" aria-label="${local(language,'Language','Nyelv')}">${issueAlternates(issue).map(([code,path]) => `<a href="${path}" hreflang="${code}" lang="${code}"${code === language ? ' aria-current="page"' : ''}>${code.toUpperCase()}</a>`).join('')}</div>
  </nav>`;
}

const green = {
  '#ffda29':'#39FF14', '#fff1a7':'#B8D5BD', '#f5eafa':'#B8D5BD', '#e23636':'#006B36',
  '#9b4dca':'#006B36', '#672a8c':'#006B36', '#29abe2':'#006B36', '#1899ce':'#006B36',
  '#8fe0f0':'#39FF14', '#fff8e9':'#B8D5BD', '#fff5b0':'#39FF14', '#121212':'#050D08',
  '#15171a':'#092B19', '#171f29':'#092B19',
};

function diagnosticCopy(html, language) {
  return html.replace(/BOOK 48H DIAGNOSTIC|Book a diagnostic|48 ÓRÁS DIAGNOSZTIKA|Diagnosztika foglalása/g, match =>
      /ÓRÁS|foglalása/.test(match) ? request('hu') : request('en'))
    .replace(/This opens an email draft[^<']+|(?:A gomb megnyit|E-mail-vázlat nyílik)[^<']+/g, text =>
      text.startsWith('This') ? draft('en') : draft('hu'))
    .replace(/(<form id="bookingForm">)/, `<p class="note publication-timing">${timing(language)}</p>$1`);
}

const sequential = prepareSequentialTemplate(read('public/comic/index.html'))
  .replace(/<script type="application\/json" id="localized-head">[\s\S]*?<\/script>/, '')
  .replace(/function applyLanguageRoute\(code,changeRoute\)\{[\s\S]*?\n\}/, '')
  .replace('applyLanguageRoute(code,changeRoute);', '');
function reader(issue, language) {
  const edition = issue.editions[language];
  const doomed = issue.theme === 'doomed';
  const branching = issue.format === 'gamebook';
  let source = branching ? read(`public/comic/issue-3/${local(language,'index','hu')}.html`) : sequential;
  source = source.replace(/href="\/issues(?:\/hu)?"/g, `href="${archivePath(language)}"`)
    .replace(/href="\/pricing(?:\?lang=hu)?"/g, `href="${pricingLink(issue,language)}"`);
  if (branching) {
    source = source.replace(/<nav aria-label="[^"]+">.*?<\/nav><\/header>/s, '</header>')
      .replace('<header class="reader-header">', '<header class="reader-header publication-header">')
      .replace('<header class="reader-header publication-header">', toolbar(issue,language) + '\n<header class="reader-header publication-header">');
  } else {
    source = source.replace(/const initialLanguage=[^;]+;/, `const initialLanguage='${language}';`);
    source = source.replace(/<nav class="reader-tools"[^>]*>[\s\S]*?<\/nav>/, toolbar(issue,language));
    if (doomed) {
      source = source.replaceAll('Issue #01','Issue #02').replaceAll('#01. szám','#02. szám')
        .replace(/perfect\b|tökéletes\b/gi, match => match === match.toLowerCase() ? 'doomed' : 'DOOMED')
        .replace('<div class="cover-title-box">', `<div class="cover-title-box"><p class="doomed-badge">${local(language,'THE DOOMED EDITION · AN ALTERNATE REALITY','THE DOOMED EDITION · EGY ALTERNATÍV VALÓSÁG')}</p>`);
      for (const [normal, alternate] of Object.entries(green)) source = source.replaceAll(normal, alternate);
    }
    source = source.replace('</body>', '<script type="module" src="/brand/sequential-navigation.mjs"></script></body>');
  }
  source = diagnosticCopy(source, language);
  source = source.replace('</body>', '<script type="module" src="/brand/reader-faq.mjs"></script></body>');
  const title = `misisimi #${String(issue.number).padStart(2,'0')} · ${titleOf(issue,language)}`;
  return replaceHead(source,language,metadata({
    language,title,description:descriptionOf(issue,language),canonical:edition.path,
    alternates:issueAlternates(issue), social:edition.social,indexable:issue.indexable,
  }), `${doomed ? '<link rel="stylesheet" href="/brand/doomed-reader.css">' : ''}<link rel="stylesheet" href="/brand/reader-nav.css">`);
}

const archiveAlternates = languages.map(language => [language,archivePath(language)]);
const archiveSocial = language => local(language,'/brand/social-preview-issues.jpg','/brand/social-preview-issues-hu.jpg');
function archive(language) {
  const heading = local(language,'All issues','Összes lapszám');
  const description = local(language,'Browse every published misisimi comic and choose an edition to read.', 'Válassz a misisimi megjelent képregényei közül.');
  const cards = published.map(issue => {
    const edition = issue.editions[language] ?? issue.editions[issue.languages[0]];
    const tag = issue.format === 'gamebook' ? local(language,'Interactive','Interaktív') : issue.theme === 'doomed' ? 'The Doomed Edition' : '';
    const publishedDate = new Intl.DateTimeFormat(local(language,'en-GB','hu-HU'),{dateStyle:'long',timeZone:'UTC'}).format(new Date(issue.published));
    const links = [language,...languages.filter(code=>code!==language)].filter(code=>issue.editions[code])
      .map(code=>`<a class="btn${code===language ? '' : ' ghost'}" lang="${code}" hreflang="${code}" href="${issue.editions[code].path}">${local(code,'Read in English','Olvasd magyarul')} →</a>`).join('');
    return `<article class="card">
  <img class="cover" src="${edition.cover}" alt="${escape(titleOf(issue,language))}">
  <div class="body">
    <span class="stamp">${local(language,'Issue #','')}${String(issue.number).padStart(2,'0')}${local(language,'','. szám')}</span>
    ${tag ? `<span class="tag">${tag}</span>` : ''}
    <h2>${escape(titleOf(issue,language))}</h2><p>${escape(descriptionOf(issue,language))}</p>
    <p class="meta"><time datetime="${issue.published}">${publishedDate}</time> · ${issue.languages.map(code=>local(language,code==='en'?'English':'Hungarian',code==='en'?'angol':'magyar')).join(local(language,' & ',' és '))}</p>
    <div class="links">${links}</div>
  </div>
</article>`;
  }).join('\n');
  return `<!doctype html>
<html lang="${language}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
${metadata({language,title:`${heading} | misisimi`,description,canonical:archivePath(language),alternates:archiveAlternates,social:archiveSocial(language)})}
<link rel="icon" href="/brand/favicon.ico"><link rel="stylesheet" href="/brand/archive.css"></head>
<body><header class="top"><a href="${latest(language).editions[language].path}"><img src="/brand/comic-logo.webp" alt="misisimi"></a>
<nav aria-label="${local(language,'Archive navigation','Archívum navigáció')}"><a href="${archivePath(local(language,'hu','en'))}" lang="${local(language,'hu','en')}">${local(language,'Magyarul','In English')}</a><a href="${pricePath(language)}">${local(language,'Pricing','Árazás')}</a></nav></header>
<section class="hero"><h1>${heading.toUpperCase()}</h1><p>${description}</p></section>
<main>${cards}</main>
<footer><span>© 2026 misisimi</span><span><a href="${pricePath(language)}">${local(language,'Pricing','Árazás')}</a> · <a href="mailto:hello@misisimi.com">hello@misisimi.com</a></span></footer>
</body></html>`;
}

const pricingSource = read('public/pricing.html');
const editionsForPricing = Object.fromEntries(published.map(issue => [issue.number,Object.fromEntries(issueAlternates(issue))]));
function pricing(language, doomed) {
  const issue = doomed ? published.find(issue => issue.theme === 'doomed') : latest(language);
  const defaultReturn = issue.editions[language].path;
  const title = local(language,'Pricing | misisimi','Árazás | misisimi') + (doomed ? ' · The Doomed Edition' : '');
  const description = local(language,
    'Fixed-price 48-hour diagnostic, automation builds and monthly support.',
    'Fix díjas, 48 órás diagnosztika, automatizálási projektek és havi támogatás.');
  const social = '/brand/social-preview-pricing' + (doomed ? '-doomed' : '') + local(language,'','-hu') + '.jpg';
  let source = pricingSource
    .replace(/(<([a-z0-9]+)[^<>]*?data-i18n="([^"]+)"[^<>]*>)[\s\S]*?(<\/\2>)/gi,
      (all,open,tag,key,close)=>prices[language][key] === undefined ? all : open+prices[language][key]+close)
    .replace(/<div class="lang"[^>]*>[\s\S]*?<\/div>/, `<div class="lang" aria-label="${local(language,'Language','Nyelv')}">${languages.map(code=>`<a class="btn" data-pricing-locale href="${pricePath(code,doomed)}"${code===language?' aria-current="page"':''} hreflang="${code}">${code.toUpperCase()}</a>`).join('')}</div>`)
    .replace(/<a([^>]*?)href="\/en"([^>]*)>/g,(all,start,end)=>{
      const action = end.includes('data-i18n="cta"') ? 'diagnostic' : end.includes('data-i18n="faqLink"') ? 'faq' : 'comic';
      const fragment = { diagnostic:'#booking', faq:'#faq', comic:'' }[action];
      return `<a${start}data-issue-return="${action}" href="${defaultReturn}${fragment}"${end}>`;
    })
    .replace(/href="\/pricing"/g, `href="${pricePath(language,doomed)}"`)
    .replace(/(<a[^>]*data-i18n="cta"[^>]*>)[^<]*(<\/a>)/, `$1${request(language)} →$2`)
    .replace('<p class="small"', `<p class="small">${timing(language)}</p><p class="small"`);
  if (doomed) source = source.replace(/perfect\b|tökéletes\b/gi, 'DOOMED');
  const navigation = JSON.stringify({issues:editionsForPricing,default:defaultReturn});
  source = source.replace('</body>', `<script type="application/json" id="pricing-editions">${navigation}</script>
<script type="module" src="/brand/pricing-navigation.mjs"></script></body>`);
  return replaceHead(source,language,metadata({
    language,title,description,canonical:pricePath(language,doomed),alternates:languages.map(code=>[code,pricePath(code,doomed)]),
    social,indexable:!doomed,
  }), `${doomed ? '<link rel="stylesheet" href="/brand/doomed-pricing.css">' : ''}<style>.lang a.btn{min-width:44px;min-height:44px;padding:8px;color:var(--ink);background:var(--paper)}.lang a[aria-current=page]{background:var(--yellow)}</style>`);
}

function sitemap() {
  const entries = [
    ...published.filter(issue => issue.indexable !== false).flatMap(issue =>
      issueAlternates(issue).map(([,path])=>[path,issueAlternates(issue)])),
    ...archiveAlternates.map(([,path])=>[path,archiveAlternates]),
    ...languages.map(language=>[pricePath(language),languages.map(code=>[code,pricePath(code)])]),
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.map(([path,alternates])=>`  <url><loc>${url(path)}</loc>${alternates.map(([code,other])=>`<xhtml:link rel="alternate" hreflang="${code}" href="${url(other)}"/>`).join('')}<xhtml:link rel="alternate" hreflang="x-default" href="${url(alternates[0][1])}"/></url>`).join('\n')}
</urlset>\n`;
}

mkdirSync(output,{recursive:true});
for (const issue of published) {
  for (const language of issue.languages) writeFileSync(new URL(`issue-${issue.number}-${language}.html`,output),reader(issue,language));
}
for (const language of languages) {
  writeFileSync(new URL(`archive-${language}.html`,output),archive(language));
  writeFileSync(new URL(`pricing-${language}.html`,output),pricing(language,false));
  writeFileSync(new URL(`pricing-doomed-${language}.html`,output),pricing(language,true));
}
writeFileSync(new URL('sitemap.xml',output),sitemap());
