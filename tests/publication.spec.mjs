import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';
import AxeBuilder from '@axe-core/playwright';
import { sections, start, transition } from '../public/comic/issue-3/game.mjs';
import { calculator, enquiryUrl, estimate, formatPrice, pricing } from '../public/brand/service-content.mjs';

const registry = JSON.parse(readFileSync(new URL('../comic-issues.json', import.meta.url), 'utf8'));
const published = registry.filter(issue => issue.status === 'published')
  .sort((a,b) => b.published.localeCompare(a.published) || b.number - a.number);
const latestEnglish = published.find(issue => issue.languages.includes('en')).editions.en.path;
const locales = [['en', ''], ['hu', '/hu']];
const endings = new Map();

function recordEnding(id, history) {
  const section = sections[id];
  if (!section.choices.length && !endings.has(id)) endings.set(id, history);
  for (const choice of section.choices) recordEnding(choice.to, transition(history, choice.to));
}
recordEnding(start, []);

test('calculator and enquiry data are shared and preserve the offer', () => {
  expect(estimate(20, 30, 40)).toEqual({ annualHours: 416, annualValue: 12480 });
  expect(estimate(calculator.hours.max, calculator.cost.max, calculator.share.max))
    .toEqual({ annualHours: 20800, annualValue: 4160000 });
  expect(estimate(25, 30, 0).annualValue).toBe(0);
  expect(formatPrice('en', pricing.diagnostic)).toBe('€750');
  const draft = new URL(enquiryUrl('hu', {
    name: 'Teszt & Próba', email: 'test@example.com', track: 'Ops Automation', bottleneck: 'Egy folyamat.',
  }));
  expect(draft.protocol).toBe('mailto:');
  expect(draft.searchParams.get('body')).toContain('Teszt & Próba');
  expect(draft.searchParams.get('body')).toContain('Működési automatizálás');
});

for (const [language, suffix] of locales) {
  test(`${language} archive, readers and pricing preserve their routes and language`, async ({ page }) => {
    await page.goto('/issues' + suffix);
    const covers = page.locator('img.cover');
    await expect(covers).toHaveCount(published.length);
    await expect(page.locator('html')).toHaveAttribute('lang', language);
    for (const cover of await covers.all()) {
      expect(await cover.evaluate(async image => {
        await image.decode();
        const rect = image.getBoundingClientRect();
        return image.naturalWidth / image.naturalHeight === 1.5 && Math.abs(rect.width / rect.height - 1.5) < .02;
      })).toBe(true);
    }

    for (const issue of [1, 2, 3]) {
      const path = '/issue/' + issue + suffix;
      const response = await page.goto(path);
      expect(response.status()).toBe(200);
      expect((response.headers()['x-robots-tag'] ?? '').includes('noindex')).toBe(issue === 2);
      await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', 'https://www.misisimi.com' + path);
      await expect(page.locator('meta[property="og:image"]')).toHaveCount(1);
      await expect(page.getByRole('navigation', { name: /reader controls|olvasó vezérlők/i })).toBeVisible();
      await page.locator('.publication-nav a[href^="/pricing"]').click();
      await expect(page.locator('html')).toHaveAttribute('lang', language);
      const back = page.locator('.back[data-issue-return]');
      await expect(back).toHaveAttribute('href', new RegExp(path + '$'));
      await back.click();
      await expect(page).toHaveURL(new RegExp(path + '$'));
    }
  });

  test(`${language} calculator, accessible form and privacy link`, async ({ page }) => {
    await page.goto('/issue/1' + suffix);
    const form = page.locator('#bookingForm');
    await expect(form.getByRole('button')).toBeEnabled();
    const toc=page.getByRole('navigation', { name: /reader controls|olvasó vezérlők/i });
    const accessibleNavigation = await toc.ariaSnapshot();
    expect(accessibleNavigation).toContain('link "EN"');
    expect(accessibleNavigation).toContain('link "HU"');
    expect(accessibleNavigation).toContain('status');
    const accessibility = await new AxeBuilder({page})
      .include('#bookingForm').include('#enquiryPrivacy')
      .withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa'])
      .analyze();
    expect(accessibility.violations.map(({id,nodes}) => ({id,targets:nodes.map(n=>n.target)}))).toEqual([]);

    await expect(form.getByRole('textbox', { name: language === 'hu' ? 'Munkahelyi e-mail' : 'Work email' }))
      .toHaveAttribute('autocomplete','email');
    const hours = page.locator('#value-hours');
    await expect(hours).toHaveAccessibleName(language === 'hu' ? /heti/i : /team hours/i);
    await hours.focus();
    await hours.press('Home');
    await expect(page.locator('#saved-hours')).toHaveText('0');
    await expect(page.locator('#saved-amount')).toHaveText('0');
    const faq = page.locator('#faqOpen');
    await faq.focus();
    await faq.press('Enter');
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(faq).toBeFocused();
    await page.locator('#enquiryPrivacy a').click();
    await expect(page).toHaveURL(new RegExp('/privacy' + suffix + '$'));
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await page.goto('/issue/3' + suffix);
    const diagnostic = page.locator('#value [data-book]');
    const track = page.locator('#track');
    await track.selectOption('Ops Automation');
    await diagnostic.click();
    await expect(track).toHaveValue('General Diagnostic');
    await expect(track).toBeFocused();

  });

  test(`${language} gamebook preserves progress across locales and restart`, async ({ page }) => {
    const other = language === 'en' ? 'hu' : 'en';
    for (const [ending, history] of endings) {
      await page.goto('/issue/3' + suffix);
      await page.locator('#begin').click();
      for (const choice of history) await page.locator(`[data-to="${choice.to}"]`).click();
      await expect(page.locator('#position')).toHaveText('§ ' + ending);
      const values = () => page.getByRole('meter').evaluateAll(nodes => nodes.map(node => node.getAttribute('aria-valuenow')));
      const scores = await values();
      await page.locator(`.reader-language a[hreflang="${other}"]`).click();
      await expect(page.locator('#position')).toHaveText('§ ' + ending);
      expect(await values()).toEqual(scores);
      await page.locator('#back').click();
      const last = history.at(-1).from;
      await expect(page.locator('#position')).toHaveText('§ ' + last);
      await page.reload();
      const resume = page.getByRole('button', { name: /resume your story|folytasd a történetet/i });
      await resume.click();
      await expect(page.locator('#position')).toHaveText('§ ' + last);
      await page.locator('#restart').click();
      await expect(resume).toBeHidden();
      await expect(page.locator('#begin')).toBeFocused();
    }
  });
}

test('legacy languages, aliases, sitemap, and small HTML', async ({ request }) => {
  for (const locale of ['af', 'es', 'fr', 'he', 'hi', 'ka', 'pl', 'sw', 'uz']) {
    const response = await request.get('/' + locale, { maxRedirects: 0 });
    expect(response.status()).toBe(308);
    expect(new URL(response.headers().location,'https://www.misisimi.com').pathname).toBe(latestEnglish);
  }
  const hu = await request.get('/pricing?lang=hu');
  expect(await hu.text()).toContain('canonical" href="https://www.misisimi.com/pricing/hu"');
  const sitemap = await request.get('/sitemap.xml');
  expect(await sitemap.text()).toContain('https://www.misisimi.com/privacy/hu');
  const html = await (await request.get('/issue/1')).text();
  expect(Buffer.byteLength(html)).toBeLessThan(150000);
  expect(html).not.toContain('data:image/webp;base64,');
  const cover = html.match(/<link rel="preload" as="image" href="([^"]+)"/)?.[1];
  expect(cover).toMatch(/^\/publication\/media\//);
  expect((await request.get(cover)).headers()['content-type']).toBe('image/webp');
});
