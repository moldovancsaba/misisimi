const from = new URLSearchParams(location.search).get('from');
const editions = JSON.parse(document.getElementById('pricing-editions').textContent);
const locale = document.documentElement.lang;
const issue = editions.issues[from]?.[locale] ?? editions.default;

for (const link of document.querySelectorAll('[data-issue-return]')) {
  const fragment = { diagnostic: '#booking', faq: '#faq', comic: '' }[link.dataset.issueReturn] ?? '';
  link.href = issue + fragment;
}

for (const link of document.querySelectorAll('[data-pricing-locale]')) {
  const target = new URL(link.href);
  if (Object.hasOwn(editions.issues, from)) target.searchParams.set('from', from);
  link.href = target.href;
}
