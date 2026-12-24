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
