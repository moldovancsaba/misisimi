// Retain the reader's existing scroll, lettering and FAQ fixes across both sequential editions.
export function prepareSequentialTemplate(source) {
  let html = source;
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

  return html;
}
