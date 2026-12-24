import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import prices from './pricing-copy.mjs';
import { business, calculator, estimate, formatNumber, formatPrice, pricing as servicePrices, serviceContent } from '../public/brand/service-content.mjs';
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

function diagnosticCopy(html, language, pricingUrl) {
  const copy = serviceContent(language);
  const en = serviceContent('en');
  const hu = serviceContent('hu');
  const options = copy.tracks.map(({value,label}) => `<option value="${escape(value)}">${escape(label)}</option>`).join('');
  const faqs = copy.questions.map(([question, answer]) => `<details><summary>${escape(question)}</summary><p>${escape(answer)}</p></details>`).join('');
  const disclosure = `<p class="note publication-timing">${escape(copy.timing)}</p>
<p class="enquiry-privacy" id="enquiryPrivacy">${business.operator} · <a href="${copy.privacyPath}">${copy.privacy}</a></p>`;
  const form = `<form id="bookingForm" aria-describedby="formNote enquiryPrivacy">
<label class="full"><span>${copy.track}</span><select id="track" name="track">${options}</select></label>
<label><span>${copy.name}</span><input id="name" name="name" autocomplete="name" required></label>
<label><span>${copy.email}</span><input id="email" name="email" type="email" autocomplete="email" required></label>
<label class="full"><span>${copy.problem}</span><textarea id="bottleneck" name="bottleneck" required rows="3"></textarea></label>
<button type="submit" class="cta full" disabled>${copy.prepare} →</button>
</form>
<noscript><p>${copy.noScript} <a href="mailto:${business.email}">${business.email}</a></p></noscript>`;
  let result = html.replace(/BOOK 48H DIAGNOSTIC|Book a diagnostic|48 ÓRÁS DIAGNOSZTIKA|Diagnosztika foglalása/g, match =>
      /ÓRÁS|foglalása/.test(match) ? hu.request : en.request)
    .replace(/<form id="bookingForm">[\s\S]*?<\/form>/, disclosure + form)
    .replace(/<p class="note" id="formNote"[^>]*>[^<]+<\/p>/, `<p class="note" id="formNote">${escape(copy.draft)}</p>`)
    .replace('<dialog id="faqDialog">', '<dialog id="faqDialog" aria-labelledby="faq-title">')
    .replace('<h2 data-i18n="faqHeading">', '<h2 id="faq-title" data-i18n="faqHeading">')
    .replace('<div id="faqs"></div>',  `<div id="faqs">${faqs}<p><a href="${escape(pricingUrl)}">${local(language,'View pricing','Árazás megtekintése')}</a></p></div>`);
  for (const [key, config] of Object.entries(calculator)) {
    if (key === 'weeks') continue;
    const input = new RegExp(`<input id="value-${key}"[^>]+>`);
    result = result.replace(input, `<input id="value-${key}" type="range" min="${config.min}" max="${config.max}" step="1" value="${config.initial}">`);
  }
  const defaults = estimate(calculator.hours.initial,calculator.cost.initial,calculator.share.initial);
  return result
    .replace(/(<output id="saved-hours"[^>]*>)[^<]*/, (_, lead) => lead+formatNumber(language,defaults.annualHours))
    .replace(/(<span id="saved-amount">)[^<]*/, (_, lead) => lead+formatNumber(language,defaults.annualValue));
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
  source = diagnosticCopy(source, language, pricingLink(issue,language));
  source = source.replace('<script type="module" src="/comic/issue-3/service.mjs"></script>', '')
    .replace('</body>', '<script type="module" src="/brand/service-controls.mjs"></script></body>');
  const title = `misisimi #${String(issue.number).padStart(2,'0')} · ${titleOf(issue,language)}`;
  return replaceHead(source,language,metadata({
    language,title,description:descriptionOf(issue,language),canonical:edition.path,
    alternates:issueAlternates(issue), social:edition.social,indexable:issue.indexable,
  }), `${doomed ? '<link rel="stylesheet" href="/brand/doomed-reader.css">' : ''}<link rel="stylesheet" href="/brand/reader-nav.css"><link rel="stylesheet" href="/brand/service-shared.css">`);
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
<footer><span>© 2026 misisimi</span><span><a href="${pricePath(language)}">${local(language,'Pricing','Árazás')}</a> · <a href="mailto:${business.email}">${business.email}</a> · <a href="${serviceContent(language).privacyPath}">${serviceContent(language).privacy}</a></span></footer>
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
  const copy = serviceContent(language);
  const amounts = {
    c1price: formatPrice(language,servicePrices.diagnostic),
    c2price: local(language,`from ${formatPrice(language,servicePrices.buildFrom)}`,`${formatPrice(language,servicePrices.buildFrom)}-tól`),
    c3price: local(language,`from ${formatPrice(language,servicePrices.supportFrom)}`,`${formatPrice(language,servicePrices.supportFrom)}-tól`),
    c1note: local(language,`If you proceed with the build, the ${formatPrice(language,servicePrices.diagnostic)} is credited in full.`,`Ha folytatod a megvalósítással, a teljes ${formatPrice(language,servicePrices.diagnostic)} levonódik az árából.`),
  };
  const labels = {...prices[language],...amounts};
  let source = pricingSource
    .replace(/(<([a-z0-9]+)[^<>]*?data-i18n="([^"]+)"[^<>]*>)[\s\S]*?(<\/\2>)/gi,
      (all,open,tag,key,close)=>labels[key] === undefined ? all : open+labels[key]+close)
    .replace(/<div class="lang"[^>]*>[\s\S]*?<\/div>/, `<div class="lang" aria-label="${local(language,'Language','Nyelv')}">${languages.map(code=>`<a class="btn" data-pricing-locale href="${pricePath(code,doomed)}"${code===language?' aria-current="page"':''} hreflang="${code}">${code.toUpperCase()}</a>`).join('')}</div>`)
    .replace(/<a([^>]*?)href="\/en"([^>]*)>/g,(all,start,end)=>{
      const action = end.includes('data-i18n="cta"') ? 'diagnostic' : end.includes('data-i18n="faqLink"') ? 'faq' : 'comic';
      const fragment = { diagnostic:'#booking', faq:'#faq', comic:'' }[action];
      return `<a${start}data-issue-return="${action}" href="${defaultReturn}${fragment}"${end}>`;
    })
    .replace(/href="\/pricing"/g, `href="${pricePath(language,doomed)}"`)
    .replace(/(<a[^>]*data-i18n="cta"[^>]*>)[^<]*(<\/a>)/, `$1${escape(copy.request)} →$2`)
    .replace('<p class="small"', `<p class="small">${escape(copy.timing)}</p><p class="small"`);
  source = source.replace('</footer>', `<p class="publication-privacy"><a href="${copy.privacyPath}">${copy.privacy}</a></p></footer>`);
  if (doomed) source = source.replace(/perfect\b|tökéletes\b/gi, 'DOOMED');
  const navigation = JSON.stringify({issues:editionsForPricing,default:defaultReturn});
  source = source.replace('</body>', `<script type="application/json" id="pricing-editions">${navigation}</script>
<script type="module" src="/brand/pricing-navigation.mjs"></script></body>`);
  return replaceHead(source,language,metadata({
    language,title,description,canonical:pricePath(language,doomed),alternates:languages.map(code=>[code,pricePath(code,doomed)]),
    social,indexable:!doomed,
  }), `${doomed ? '<link rel="stylesheet" href="/brand/doomed-pricing.css">' : ''}<style>.lang a.btn{min-width:44px;min-height:44px;padding:8px;color:var(--ink);background:var(--paper)}.lang a[aria-current=page]{background:var(--yellow)}</style>`);
}

function privacyPage(language) {
  const copy = serviceContent(language);
  const title = local(language,'Privacy for diagnostic enquiries','A diagnosztikai megkeresések adatkezelése');
  const contact = `<a href="mailto:${business.email}">${business.email}</a>`;
  const sections = local(language,[
    ['Who handles your enquiry', `${business.operator} operates ${business.brand}. For questions about privacy or your enquiry, email ${contact}.`],
    ['What the form does', 'The form uses your name, work email, diagnostic track and workflow description to open a draft in your email app. Preparing the draft does not submit your answers to the website. Your email provider handles the draft and delivery.'],
    ['When you send the email', 'We use the details you send to assess and respond to your request and, where relevant, arrange the diagnostic. Please avoid sending passwords, sensitive personal information, or other people’s confidential details.'],
    ['Website operation', 'The hosting service receives ordinary connection information when it serves a page. Issue #03 stores your story progress in your browser. You can remove that progress with Restart story or by clearing this site’s browser data.'],
    ['Questions about your data', `To ask about the personal information in your enquiry or to request access, correction or deletion, email ${contact}.`],
  ],[
    ['Ki kezeli a megkeresést?', `A ${business.brand} üzemeltetője a ${business.operator} Adatkezelési kérdés vagy megkeresés esetén írj ide: ${contact}.`],
    ['Hogyan működik az űrlap?', 'Az űrlap a nevedből, munkahelyi e-mail-címedből, a választott témából és a munkafolyamat leírásából e-mail-piszkozatot nyit a levelezőprogramodban. A piszkozat előkészítésekor a válaszok nem kerülnek a weboldal szerverére. A piszkozatot és a kézbesítést a levelezési szolgáltatód kezeli.'],
    ['Mi történik az e-mail elküldése után?', 'A megadott adatokat a megkeresés értékelésére és megválaszolására, valamint szükség esetén a diagnosztika egyeztetésére használjuk. Kérjük, ne küldj jelszót, különleges személyes adatot vagy mások bizalmas adatait.'],
    ['A weboldal működése', 'Az oldal betöltésekor a tárhelyszolgáltató a szokásos kapcsolati adatokat kapja meg. A 03. lapszám a történet előrehaladását a böngésződben tárolja. Ezt a történet újraindításával vagy a webhely helyi adatainak törlésével távolíthatod el.'],
    ['Az adataiddal kapcsolatos kérdések', `A megkeresésben szereplő személyes adataidról, illetve a hozzáférésről, helyesbítésről vagy törlésről ezen a címen érdeklődhetsz: ${contact}.`],
  ]);
  const alternates = languages.map(code => [code,serviceContent(code).privacyPath]);
  return `<!doctype html><html lang="${language}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
${metadata({language,title:`${title} | misisimi`,description:title,canonical:copy.privacyPath,alternates,social:archiveSocial(language)})}
<link rel="icon" href="/brand/favicon.ico"><link rel="stylesheet" href="/brand/privacy.css"></head>
<body><main><a href="${latest(language).editions[language].path}">← misisimi</a><h1>${title}</h1>
${sections.map(([heading,text]) => `<section><h2>${heading}</h2><p>${text}</p></section>`).join('')}
<a hreflang="${local(language,'hu','en')}" href="${serviceContent(local(language,'hu','en')).privacyPath}">${local(language,'Magyarul','In English')}</a>
</main></body></html>`;
}

const media = new URL('media/',output);
const extensions = {'image/jpeg':'jpg','image/png':'png','image/webp':'webp','font/woff':'woff','font/woff2':'woff2'};
function externalizeAssets(html) {
  return html.replace(/data:(image\/(?:jpeg|png|webp)|font\/woff2?);base64,([A-Za-z0-9+/=]+)/g, (_,mime,payload) => {
    const bytes = Buffer.from(payload,'base64');
    const digest = createHash('sha256').update(bytes).digest('hex').slice(0,20);
    const name = `${digest}.${extensions[mime]}`;
    const path = new URL(name,media);
    if (!existsSync(path)) writeFileSync(path,bytes);
    return '/publication/media/' + name;
  });
}
function writePage(name, html) {
  const document = externalizeAssets(html);
  const cover = document.match(/--cover-art:url\('([^']+)'\)/)?.[1];
  const preload = cover ? `<link rel="preload" as="image" href="${cover}" fetchpriority="high">` : '';
  writeFileSync(new URL(name,output),document.replace('</head>',preload+'</head>'));

}

function sitemap() {
  const entries = [
    ...published.filter(issue => issue.indexable !== false).flatMap(issue =>
      issueAlternates(issue).map(([,path])=>[path,issueAlternates(issue)])),
    ...archiveAlternates.map(([,path])=>[path,archiveAlternates]),
    ...languages.map(language=>[serviceContent(language).privacyPath,languages.map(code=>[code,serviceContent(code).privacyPath])]),
    ...languages.map(language=>[pricePath(language),languages.map(code=>[code,pricePath(code)])]),
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.map(([path,alternates])=>`  <url><loc>${url(path)}</loc>${alternates.map(([code,other])=>`<xhtml:link rel="alternate" hreflang="${code}" href="${url(other)}"/>`).join('')}<xhtml:link rel="alternate" hreflang="x-default" href="${url(alternates[0][1])}"/></url>`).join('\n')}
</urlset>\n`;
}

mkdirSync(media,{recursive:true});
for (const issue of published) {
  for (const language of issue.languages) writePage(`issue-${issue.number}-${language}.html`,reader(issue,language));
}
for (const language of languages) {
  writePage(`archive-${language}.html`,archive(language));
  writePage(`pricing-${language}.html`,pricing(language,false));
  writePage(`pricing-doomed-${language}.html`,pricing(language,true));
  writePage(`privacy-${language}.html`,privacyPage(language));
}
writeFileSync(new URL('sitemap.xml',output),sitemap());
