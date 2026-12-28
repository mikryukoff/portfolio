// Optional. See docs/AUDIT.md for the isolated Playwright installation.
import { mkdirSync, readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const requireQA = createRequire(new URL('../.cache/qa/package.json', import.meta.url));
const { chromium } = requireQA('playwright-core');
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const page = await browser.newPage({reducedMotion: 'reduce'});
const url = process.env.PORTFOLIO_URL || 'http://127.0.0.1:4388/portfolio/';
const output = process.env.AUDIT_DIR || '.cache/i11/audit/';
mkdirSync(output, {recursive: true});
const widths = [1920, 1440, 1363, 1280, 1024, 820, 768, 540, 390, 375, 360, 320];
let maxOffset = 0;
const errors = new Set();
const cancelledImages = new Set();
page.on('requestfailed', request => {
  const reason = request.failure()?.errorText;
  // Chromium cancels pending lazy images when the test navigates or changes srcset.
  if (request.resourceType() === 'image' && reason === 'net::ERR_ABORTED') {
    cancelledImages.add(request.url());
  } else {
    errors.add(reason + ' ' + request.url());
  }
});
page.on('response', response => {
  if (response.status() >= 400 && response.url() !== url + 'missing-route/') errors.add(response.url());
});
page.on('pageerror', error => errors.add(error.message));
page.on('console', msg => {
  if (msg.type() === 'error') errors.add(msg.text());
});

async function checkCardRows(width) {
  const covers = await page.locator('#projects .card:not(.featured) .media').evaluateAll(items =>
    items.map(item => {
      const img = item.querySelector('img');
      const frame = item.getBoundingClientRect();
      const rect = img.getBoundingClientRect();
      return Math.abs(frame.width - 2 * frame.height) <= 1 &&
        Math.abs(rect.width - rect.height * img.naturalWidth / img.naturalHeight) <= 1 &&
        rect.top >= frame.top && rect.bottom <= frame.bottom &&
        rect.left >= frame.left && rect.right <= frame.right;
    }));
  assert(covers.every(Boolean), width + 'px: distorted or clipped cover');
  const cards = await page.locator('#projects .card:not(.featured)').evaluateAll(items => {
    const selectors = ['.media', '.category', 'h3', 'h3 + p', '.role', 'strong', '.tags', '.link', '.secondary a'];
    return items.map(card => ({
      name: card.querySelector('h3').textContent,
      clipped: card.scrollWidth > card.clientWidth + 1 || card.scrollHeight > card.clientHeight + 1,
      tops: Object.fromEntries(selectors.map(s => [s, card.querySelector(s).getBoundingClientRect().top])),
    }));
  });
  const columns = width <= 760 ? 1 : width <= 1100 ? 2 : 3;
  assert.equal(cards.length, 10);
  for (const card of cards) assert(!card.clipped, width + 'px: ' + card.name);
  for (let i = 0; i < cards.length; i += columns) {
    const row = cards.slice(i, i + columns);
    for (const selector of Object.keys(row[0].tops)) {
      const tops = row.map(card => card.tops[selector]);
      const delta = Math.max(...tops) - Math.min(...tops);
      maxOffset = Math.max(delta, maxOffset);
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
  const order = ['docpipeai','quizfactory','ai-secretary','expim','common','travel-planner',
    'class-fund','english-tutor','internships','lenivins','buyer-cabinet'];
  assert.deepEqual(paths, order.map(slug => 'projects/' + slug + '/'));
  const categories = await page.locator('.card .category').allTextContents();
  const [commercial, brief, personal, , , practice] = categories;
  assert.equal(new Set(categories).size, 4);
  assert.deepEqual(categories, [commercial, brief, personal, brief, personal,
    practice, practice, practice, practice, brief, brief]);
  assert.equal(await page.locator('.card.featured').count(), 1);
  for (const width of widths) {
    await page.setViewportSize({ width, height: width < 600 ? 844 : 900 });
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
      const clipped = await page.locator('main :is(h1,h2,h3,p,strong,summary,figcaption,.tags,li,a)').evaluateAll(nodes =>
        nodes.filter(n => {
          if (!n.clientWidth) return false;
          const style = getComputedStyle(n);
          return (style.overflowX !== 'visible' && n.scrollWidth > n.clientWidth + 2) ||
            (style.overflowY !== 'visible' && n.scrollHeight > n.clientHeight + 2);
        }).map(n => n.textContent.slice(0,50)));
      assert.deepEqual(clipped, [], width + 'px ' + path + ' ' + clipped);
      if (!path) await checkCardRows(width);
      if (!path && width === 390) await page.locator('#projects').screenshot({...capture, path: output + 'projects-390.png'});
      if ([390,1440].includes(width) && path !== '404.html') {
        const name = path.split('/')[1] || 'home';
        const prefix = output + name + '-' + width;
        if (!path) {
          await page.evaluate(() => scrollTo(0, 0));
          await page.screenshot({...capture, path: prefix + '.png'});
        }
        await page.screenshot({...capture, path: prefix + '-full.png', fullPage: true});
        if (name === 'quizfactory' || name === 'buyer-cabinet') {
          await page.locator('#interface').screenshot({...capture, path: prefix + '-gallery.png'});
        }
        if (!path && width === 1440) {
          for (const slug of ['quizfactory', 'buyer-cabinet']) {
            await page.locator('.card').nth(order.indexOf(slug)).screenshot({...capture, path: output + slug + '-card.png'});
          }
          await page.locator('article.featured').screenshot({...capture, path: output + 'docpipeai-card.png'});
          for (const id of ['about','experience','projects','education']) {
            await page.locator('#' + id).screenshot({...capture, path: output + id + (id === 'projects' ? '-section' : '') + '.png'});
          }
          await page.evaluate(() => document.querySelector('#projects').scrollIntoView());
          await page.screenshot({path: output + 'projects.png'});
        }
      }
    }
  }
  console.log(widths.length * (paths.length + 2), 'page sizes, max card offset', maxOffset);
  for (const width of [1440, 390]) {
    await page.setViewportSize({width, height: 900});
    await page.goto(url + 'projects/docpipeai/');
    await page.evaluate(async () => Promise.all([...document.images].map(img => { img.loading = 'eager'; return img.decode(); })));
    for (const id of ['interface', 'sample']) {
      const section = page.locator('#' + id);
      await section.screenshot({...capture, path: output + id + '-' + width + '.png'});
      const trigger = section.locator('[data-zoom]').nth(id === 'sample' ? 1 : 0);
      await trigger.focus();
      await key('Enter');
      await section.locator('dialog[open] img').evaluate(el => el.decode());
      if (id === 'sample') await page.screenshot({path: output + 'zoom-' + width + '.png'});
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
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 900 });
    const covers = [];
    for (const path of ['', ...paths]) {
      await page.goto(url + path);
      const links = await page.locator('[data-zoom]').all();
      if (!path) {
        assert.equal(links.length, paths.length);
        for (const link of links) covers.push(await link.getAttribute('href'));
      } else {
        const sources = await page.locator('#interface [data-zoom]').evaluateAll(items => items.map(a => a.getAttribute('href')));
        assert(sources.includes(covers[paths.indexOf(path)]), path);
        assert.equal(new Set(sources).size, sources.length, 'Duplicate image on ' + path);
        assert.equal(sources.length, [5,8,3,4,3,5,5,4,3,5,6][paths.indexOf(path)], path);
        const label = await page.locator('main .category').innerText();
        assert.equal(label.split(' · ')[0], categories[paths.indexOf(path)]);
        await page.locator('main summary').focus();
        await key('Enter');
        assert(await page.locator('main details p').isVisible());
        await key('Enter');
      }
      for (const link of links) {
        await link.focus();
        await key('Enter');
        const dialog = page.locator('dialog[open]');
        const photo = dialog.locator('img');
        await photo.evaluate(img => img.decode());
        assert.equal(await photo.getAttribute('src'), await link.evaluate(a => a.href));
        assert(await photo.getAttribute('alt'));
        await dialog.locator('button[type=button]').focus();
        await key('Enter');
        assert(await photo.evaluate(img => img.clientWidth === img.naturalWidth));
        await key('Escape');
        assert(await link.evaluate(a => a === document.activeElement));
      }
      console.log(width, path || 'home', links.length, 'images checked');
    }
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
  for (const src of cancelledImages) {
    const response = await page.request.get(src);
    assert.equal(response.status(), 200, src);
    assert((await response.body()).length > 0, src);
  }
  console.log('Rechecked cancelled image URLs:', cancelledImages.size);
  console.log('Browser checks passed');
} finally {
  await browser.close();
}
