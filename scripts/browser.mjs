// Optional. See docs/AUDIT.md for the isolated Playwright installation.
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const requireQA = createRequire(new URL('../.cache/qa/package.json', import.meta.url));
const { chromium } = requireQA('playwright-core');
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const page = await browser.newPage({reducedMotion: 'reduce'});
const url = process.env.PORTFOLIO_URL || 'http://127.0.0.1:4388/portfolio/';
const errors = new Set();
page.on('pageerror', error => errors.add(error.message));
page.on('console', msg => {
  if (msg.type() === 'error') errors.add(msg.text());
});

async function checkCardRows(width) {
  const cards = await page.locator('#projects .card:not(.featured)').evaluateAll(items => {
    const selectors = ['.media', '.category', 'h3', 'h3 + p', '.role', 'strong', '.tags', '.link', '.secondary a'];
    return items.map(card => ({
      name: card.querySelector('h3').textContent,
      clipped: card.scrollWidth > card.clientWidth + 1 || card.scrollHeight > card.clientHeight + 1,
      tops: Object.fromEntries(selectors.map(s => [s, card.querySelector(s).getBoundingClientRect().top])),
    }));
  });
  const columns = width <= 760 ? 1 : width <= 1100 ? 2 : 3;
  assert.equal(cards.length, 9);
  for (const card of cards) assert(!card.clipped, width + 'px: ' + card.name);
  for (let i = 0; i < cards.length; i += columns) {
    const row = cards.slice(i, i + columns);
    for (const selector of Object.keys(row[0].tops)) {
      const tops = row.map(card => card.tops[selector]);
      const delta = Math.max(...tops) - Math.min(...tops);
      assert(delta <= 2, width + 'px: ' + row[0].name + ' row, ' + selector + ' offset ' + delta);
    }
  }
}

async function inspect() {
  const capture = { style: 'header { position:relative !important; top:auto !important; }' };
  await page.goto(url);
  assert.equal((await page.request.get(url + 'network.webp')).status(), 200);
  const paths = await page.locator('article a[href^="/portfolio/projects/"]').evaluateAll(
    links => links.map(link => link.pathname.slice('/portfolio/'.length)),
  );
  assert(paths.length === 10 && paths.length === new Set(paths).size);
  for (const width of [1920, 1440, 1363, 1280, 1024, 820, 768, 540, 390, 360, 320]) {
    await page.setViewportSize({ width, height: width < 600 ? 844 : 960 });
    for (const path of ['', ...paths, '404.html']) {
      const response = await page.goto(url + path);
      assert.equal(response.status(), 200);
      await page.evaluate(async () => {
        await document.fonts.ready;
        await Promise.all([...document.images].map(img => {
          img.loading = 'eager';
          return img.decode();
        }));
      });
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), 0, width + ' ' + path);
      if (!path) await checkCardRows(width);
      if ([390,1440].includes(width) && ['', 'projects/docpipeai/', 'projects/expim/', 'projects/common/'].includes(path)) {
        const name = path.split('/')[1] || 'home';
        const prefix = 'docs/audit/' + name + '-' + width;
        if (!path) await page.screenshot({...capture, path: prefix + '.png'});
        await page.screenshot({...capture, path: prefix + '-full.png', fullPage: true});
        if (!path && width === 1440) {
          await page.locator('article.featured').screenshot({...capture, path: 'docs/audit/docpipeai-card.png'});
          for (const id of ['about','experience','projects','education']) {
            await page.locator('#' + id).screenshot({...capture, path: 'docs/audit/' + id + (id === 'projects' ? '-section' : '') + '.png'});
          }
          await page.evaluate(() => document.querySelector('#projects').scrollIntoView());
          await page.screenshot({path: 'docs/audit/projects.png'});
        }
      }
    }
  }
  for (const width of [1440, 390]) {
    await page.setViewportSize({width, height: 900});
    await page.goto(url + 'projects/docpipeai/');
    await page.evaluate(async () => Promise.all([...document.images].map(img => { img.loading = 'eager'; return img.decode(); })));
    for (const id of ['interface', 'sample']) {
      const section = page.locator('#' + id);
      await section.screenshot({...capture, path: 'docs/audit/' + id + '-' + width + '.png'});
      const trigger = section.locator('[data-zoom]').nth(id === 'sample' ? 1 : 0);
      await trigger.focus();
      await key('Enter');
      await section.locator('dialog[open] img').evaluate(el => el.decode());
      if (id === 'sample') await page.screenshot({path: 'docs/audit/zoom-' + width + '.png'});
      await section.locator('button[type=button]').focus();
      await key('Enter');
      assert.equal(await section.locator('dialog.actual').count(), 1);
      await key('Escape');
      assert(await active('#' + id + ' [data-zoom]'));
    }
    const sample = await page.request.get(await page.locator('#sample a').first().evaluate(a => a.href));
    assert.equal(sample.status(), 200);
    assert.equal((await sample.body()).subarray(0,5).toString(), '%PDF-');
    const pending = page.waitForEvent('download');
    await page.locator('#sample a[download]').click();
    assert.equal((await pending).suggestedFilename(), 'docpipeai-passport-demo.pdf');
  }
  await page.setViewportSize({width: 1440,height:960});
  let zoomed = 0;
  for (const path of paths) {
    await page.goto(url + path);
    for (const link of await page.locator('[data-zoom]').all()) {
      await link.click();
      await page.locator('dialog[open] img').evaluate(img => img.decode());
      await key('Escape');
      zoomed++;
    }
  }
  assert.equal(zoomed, 14);
  assert.deepEqual([...errors], []);
}

const key = k => page.keyboard.press(k);
const active = selector => page.evaluate(s => document.activeElement.matches(s), selector);
async function tab(selector) {
  for (let i = 0; i < 65; i++) {
    await key('Tab');
    if (await active(selector)) {
      assert(await page.evaluate(() => getComputedStyle(document.activeElement).outlineStyle !== 'none'));
      return;
    }
  }
  throw Error('Unreachable with Tab: ' + selector);
}

async function keyboard() {
  await page.setViewportSize({width: 1440, height: 960});
  await page.goto(url);
  await tab('.skip');
  await key('Enter');
  await page.waitForURL('**/#main');
  await tab('a[href="#projects"]');
  await key('Enter');
  await page.waitForURL('**/#projects');
  await tab('a[href="/portfolio/projects/docpipeai/"]');
  await key('Enter');
  await page.waitForURL('**/projects/docpipeai/');
  await tab('a[download]');
  const download = page.waitForEvent('download');
  await key('Enter');
  const filename = 'CV_Mikryukov_Denis_Python_Backend_Developer.pdf';
  const resume = readFileSync('public/resume.pdf');
  async function verifyResume(file) {
    assert.equal(file.suggestedFilename(), filename);
    assert.deepEqual(readFileSync(await file.path()), resume);
  }
  await verifyResume(await download);
  await page.goto(url);
  for (const selector of ['header','.intro','#contacts']) {
    const pending = page.waitForEvent('download');
    await page.locator(selector + ' a[download]').click();
    await verifyResume(await pending);
  }
  for (const id of ['about','experience','projects','skills','education','contacts']) {
    await page.locator('.bar > nav a[href$="#' + id + '"]').click();
    await page.waitForSelector('.bar > nav a[href$="#' + id + '"][aria-current]');
    assert((await page.locator('#' + id).boundingBox()).y >= 72);
  }
  await page.setViewportSize({width: 390, height: 844});
  await page.goto(url + 'projects/expim/');
  await tab('summary');
  await key('Enter');
  await tab('details a');
  await key('Escape');
  assert(await active('summary'));
  await tab('a[data-zoom]');
  await key('Enter');
  await page.locator('dialog[open] img').evaluate(el => el.decode());
  await key('Escape');
  assert(await active('a[data-zoom]'));
  await page.reload();
  await tab('summary');
  await key('Enter');
  await tab('details a[href="/portfolio/#contacts"]');
  await key('Enter');
  await page.waitForURL('**/#contacts');
  assert.equal(await page.locator('details[open]').count(), 0);
  assert.deepEqual([...errors], []);
  const response = await page.goto(url + 'missing-route/');
  assert.equal(response.status(), 404);
  assert.equal(await page.locator('h1').innerText(), 'Страница не найдена');
}

try {
  await inspect();
  await keyboard();
  console.log('Browser checks passed');
} finally {
  await browser.close();
}
