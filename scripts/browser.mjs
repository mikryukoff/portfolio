// Optional. See docs/AUDIT.md for the isolated Playwright installation.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const requireQA = createRequire(new URL('../.cache/qa/package.json', import.meta.url));
const { chromium } = requireQA('playwright-core');
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const page = await browser.newPage();
const url = process.env.PORTFOLIO_URL || 'http://127.0.0.1:4388/portfolio/';
const errors = new Set();
page.on('pageerror', error => errors.add(error.message));
page.on('console', msg => {
  if (msg.type() === 'error') errors.add(msg.text());
});

async function inspect() {
  await page.goto(url);
  const paths = await page.locator('article a[href^="/portfolio/projects/"]').evaluateAll(
    links => links.map(link => link.pathname.slice('/portfolio/'.length)),
  );
  assert(paths.length && paths.length === new Set(paths).size);
  for (const width of [1440, 1280, 1024, 820, 768, 540, 390, 360, 320]) {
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
      if ([390,1440].includes(width) && ['', 'projects/docpipeai/', 'projects/expim/'].includes(path)) {
        const name = path.split('/')[1] || 'home';
        const prefix = 'docs/audit/' + name + '-' + width;
        if (!path) await page.screenshot({path: prefix + '.png'});
        await page.screenshot({path: prefix + '-full.png', fullPage: true});
        if (!path && width === 1440) {
          await page.locator('article.featured').screenshot({path: 'docs/audit/docpipeai-card.png'});
          await page.locator('#experience').screenshot({path: 'docs/audit/experience.png'});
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
      await section.screenshot({path: 'docs/audit/' + id + '-' + width + '.png'});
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
  assert.equal((await download).suggestedFilename(), 'resume.pdf');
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
