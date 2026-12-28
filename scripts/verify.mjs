import { readFileSync, readdirSync, statSync } from 'node:fs';
import assert from 'node:assert/strict';

const origin = 'https://mikryukoff.github.io';
const base = '/portfolio';
const read = path => readFileSync('dist' + path, 'utf8');
const files = readdirSync('dist', {recursive:true}).map(p => '/' + p.replaceAll('\\','/'));
const pages = files.filter(p => p.endsWith('.html'));
const sitemap = [...read('/sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
const indexed = [];
const external = new Set();
const demos = new Set(['LENIVINS-AI_test', 'PlazmaBuyerCabinet'].map(repo => origin + '/' + repo + '/'));
let count = 0;

function check(target, page) {
  assert(target.trim(), 'Empty link on ' + page);
  const url = new URL(target, origin + base + page);
  if (url.origin !== origin || demos.has(target)) {
    assert(['mailto:', 'https:'].includes(url.protocol), target);
    external.add(target);
    return;
  }
  assert(url.pathname.startsWith(base + '/'), target);
  const file = decodeURIComponent(url.pathname.slice(base.length)) + (url.pathname.endsWith('/') ? 'index.html' : '');
  assert(files.includes(file) && statSync('dist' + file).size > 0, page + ' -> ' + target);
  if (url.hash) assert(read(file).includes('id="' + decodeURIComponent(url.hash.slice(1)) + '"'), target);
  count++;
}

for (const file of pages) {
  const html = read(file);
  const path = file.replace(/index\.html$/, '');
  // Имена репозиториев и ранее опубликованные slug остаются в адресах.
  const copy = html.replace(/\b(?:href|src|srcset)="[^"]*"/g, '').replace(/https:\/\/[^"\s<]+/g, '');
  assert.doesNotMatch(copy, /CashFactories|EXPIM Analytics|LENIVINS\.AI|Plazma Online|NovaSkill|тестов\S* задан|при сдаче|собеседован|в рамках отбора/i, file);
  const photos = [...html.matchAll(/<a\b[^>]*\bdata-zoom\b[^>]*>/g)].map(([tag]) => tag.match(/href="([^"]+)"/)?.[1]);
  assert.equal(new Set(photos).size, photos.length, 'Duplicate image on ' + path);
  if (path.startsWith('/projects/')) assert(photos.length >= 3, path);
  assert.equal(html.match(/<h1\b/g)?.length, 1, file);
  assert.match(html, /<title>[^<]+<\/title>/);
  assert.match(html, /name="description" content="[^"]+"/);
  assert.equal(html.match(/property="og:title" content="([^"]+)"/)?.[1], html.match(/<title>([^<]+)<\/title>/)?.[1], file);
  assert.equal(html.match(/property="og:description" content="([^"]+)"/)?.[1], html.match(/name="description" content="([^"]+)"/)?.[1], file);
  assert(html.includes('property="og:image" content="' + origin + base + '/share.png"'), file);
  const data = JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/s)[1]);
  assert.equal(data['@type'], 'Person');
  if (path === '/404.html') assert(html.includes('content="noindex"'));
  else {
    assert(html.includes('rel="canonical" href="' + origin + base + path + '"'), path);
    assert(html.includes('property="og:url" content="' + origin + base + path + '"'), path);
    indexed.push(origin + base + path);
    if (path !== '/') assert(read('/index.html').includes('href="' + base + path + '"'), path);
  }
  for (const [,target] of html.matchAll(/(?:\s(?:src|href)|property="og:image" content)="([^"]*)"/g)) check(target,path);
  for (const [,sources] of html.matchAll(/\ssrcset="(.*?)"/g)) {
    for (const item of sources.split(',')) check(item.trim().split(/\s/)[0],path);
  }
  for (const [,src] of html.matchAll(/--art:\s*url\(([^)]+)\)/g)) check(src, path);
  for (const [tag] of html.matchAll(/<img\b[^>]*>/g)) assert.match(tag,/\salt="/);
}
for (const file of files.filter(p => p.endsWith('.css'))) {
  for (const [,src] of read(file).matchAll(/url\(["']?([^'")]+)["']?\)/g)) {
    if (!src.startsWith('data:')) check(src,file);
  }
}
assert(pages.length === 13 && pages.includes('/404.html'));
for (const demo of demos) assert(external.has(demo), demo);
assert.deepEqual(sitemap.sort(),indexed.sort());
assert(read('/robots.txt').includes('Sitemap: ' + origin + base + '/sitemap.xml'));
assert(read('/docpipeai-passport-demo.pdf').startsWith('%PDF-'));
assert(read('/resume.pdf').startsWith('%PDF-'));
console.log(pages.length, 'HTML pages,', count, 'local references,', sitemap.length, 'indexed pages');
console.log('External addresses for manual review:', [...external]);
