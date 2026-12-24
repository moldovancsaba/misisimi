import { calculator, enquiryUrl, estimate, formatNumber, serviceContent } from './service-content.mjs';

const language = document.documentElement.lang === 'hu' ? 'hu' : 'en';
const copy = serviceContent(language);
const byId = id => document.getElementById(id);
const form = byId('bookingForm');
const dialog = byId('faqDialog');
const open = byId('faqOpen');

form.addEventListener('submit', event => {
  event.preventDefault();
  location.href = enquiryUrl(language, Object.fromEntries(new FormData(form)));
});
form.querySelector('button[type="submit"]').disabled = false;

for (const button of document.querySelectorAll('[data-book]')) {
  button.addEventListener('click', () => {
    const track = byId('track');
    track.value = button.dataset.book;
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
    byId('booking').scrollIntoView({ block: 'start', behavior: reducedMotion ? 'instant' : 'smooth' });
    track.focus({ preventScroll: true });
  });
}

open.addEventListener('click', () => dialog.showModal());
byId('faqClose').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener('close', () => open.focus({ preventScroll: true }));
if (location.hash === '#faq') open.click();

const keys = Object.keys(calculator).filter(key => key !== 'weeks');
const inputs = keys.map(key => byId('value-' + key));

function update() {
  const [hours, cost, share] = inputs.map(el => el.valueAsNumber);
  const fmt = value => formatNumber(language, value);
  const labels = [`${fmt(hours)} ${copy.hourUnit}`, `${fmt(cost)} EUR`, `${fmt(share)}%`];
  inputs.forEach((input, i) => {
    byId('read-' + keys[i]).textContent = labels[i];
    input.setAttribute('aria-valuetext', labels[i]);
    const progress = (input.valueAsNumber - Number(input.min)) / (Number(input.max) - Number(input.min));
    input.style.setProperty('--progress', `${progress * 100}%`);
  });
  const result = estimate(hours, cost, share);
  byId('saved-hours').textContent = fmt(result.annualHours);
  byId('saved-amount').textContent = fmt(result.annualValue);
}

inputs.forEach(input => input.addEventListener('input', update));
update();
