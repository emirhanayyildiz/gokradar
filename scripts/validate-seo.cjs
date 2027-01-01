'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const read = name => fs.readFileSync(path.join(root, name), 'utf8');
const exists = name => fs.existsSync(path.join(root, name));
const domain = read('CNAME').trim();
const origin = 'https://' + domain;

for (const file of ['robots.txt', 'sitemap.xml', 'llms.txt', 'llms-full.txt']) {
  assert.ok(exists(file), 'Missing root discovery file: ' + file);
}

const robots = read('robots.txt');
assert.ok(robots.includes('Sitemap: ' + origin + '/sitemap.xml'), 'robots.txt must point to the canonical sitemap');

const sitemap = read('sitemap.xml');
assert.ok(sitemap.includes('http://www.sitemaps.org/schemas/sitemap/0.9'), 'Sitemap namespace is missing');
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
assert.ok(urls.length > 0, 'Sitemap must contain at least one URL');
assert.ok(urls.every(url => url.startsWith(origin + '/')), 'Sitemap URLs must use the canonical origin');
assert.ok(urls.every(url => !url.includes('#')), 'Sitemap must not contain fragment-only URLs');
assert.equal(new Set(urls).size, urls.length, 'Sitemap contains duplicate URLs');

for (const file of ['llms.txt', 'llms-full.txt']) {
  const content = read(file);
  assert.ok(content.startsWith('# GökRadar'), file + ' must have a clear title');
  assert.ok(content.includes(origin), file + ' must reference the canonical site');
}

assert.ok(!exists('gokradar-seo-dosyalari/robots.txt'), 'Remove stale nested robots.txt duplicate');
assert.ok(!exists('gokradar-seo-dosyalari/sitemap.xml'), 'Remove stale nested sitemap.xml duplicate');

console.log('GökRadar SEO validation passed: root files, canonical host, robots sitemap reference and fragment-free sitemap.');
