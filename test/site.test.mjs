// The site turns the Jekyll-style markdown in content/docs into Starlight pages: check the conversion.
import test from 'node:test';
import assert from 'node:assert/strict';
import { convertBody, parseFront, slugOf, urlOf } from '../scripts/sync-docs.mjs';

test('page addresses', () => {
  assert.equal(slugOf('index.md'), '');
  assert.equal(slugOf('user/index.md'), 'user');
  assert.equal(urlOf('user/tour.md'), '/user/tour/');
  assert.equal(urlOf('index.md', '/sqiril-copilot'), '/sqiril-copilot/');
  assert.equal(urlOf('agents.md', '/sqiril-copilot/'), '/sqiril-copilot/agents/');
});

test('front matter', () => {
  const { data, body } = parseFront('---\ntitle: Coding agents\nparent: Developer guide\nnav_order: 3\nhas_children: true\n---\n\nHi');
  assert.deepEqual(data, { title: 'Coding agents', parent: 'Developer guide', nav_order: 3, has_children: true });
  assert.equal(body, '\nHi');
});

test('Jekyll syntax becomes Starlight markdown', () => {
  const out = convertBody('\n# Title\n{: .no_toc }\n\n## Contents\n{: .no_toc .text-delta }\n\n1. TOC\n{:toc}\n\nSee [CI]({% link developer/ci.md %}#cache).\n\n{: .warning }\nCareful.\n\nUse `{% raw %}{% link x.md %}{% endraw %}`.\n', '/b');
  assert.ok(!out.includes('# Title'));
  assert.ok(!out.includes('{:toc}') && !out.includes('no_toc'));
  assert.ok(out.includes('[CI](/b/developer/ci/#cache)'));
  assert.ok(out.includes(':::caution\nCareful.\n:::'));
  assert.ok(out.includes('`{% link x.md %}`'), 'raw text stays as written');
});

// Downloads: the buttons pick the installer of each system from the newest GitHub release.
import { pickAssets, detectOs, humanSize, installCommand, PLATFORMS } from '../src/data/assets.mjs';
const gh = (n, size = 5_000_000) => ({ name: n, url: `https://github.com/devaraj764/SqirilCopilot/releases/download/v0.1.0/${n}`, size });
const RELEASE = [
  'Sqiril.Copilot_0.1.0_aarch64.dmg', 'Sqiril.Copilot_0.1.0_x64.dmg', 'Sqiril.Copilot_aarch64.app.tar.gz', 'Sqiril.Copilot_aarch64.app.tar.gz.sig',
  'Sqiril.Copilot_0.1.0_x64-setup.exe', 'Sqiril.Copilot_0.1.0_x64-setup.exe.sig', 'Sqiril.Copilot_0.1.0_x64_en-US.msi',
  'Sqiril.Copilot_0.1.0_amd64.AppImage', 'Sqiril.Copilot_0.1.0_amd64.deb', 'Sqiril.Copilot-0.1.0-1.x86_64.rpm', 'latest.json', 'sqiril-copilot.tgz',
].map((n) => gh(n));

test('downloads: each system gets its own installer, best first, and never the updater files or the old package', () => {
  const names = (id) => pickAssets(RELEASE, id).map((a) => a.name);
  assert.deepEqual(names('mac-arm'), ['Sqiril.Copilot_0.1.0_aarch64.dmg']);
  assert.deepEqual(names('mac-intel'), ['Sqiril.Copilot_0.1.0_x64.dmg']);
  assert.deepEqual(names('windows'), ['Sqiril.Copilot_0.1.0_x64-setup.exe', 'Sqiril.Copilot_0.1.0_x64_en-US.msi']);
  assert.deepEqual(names('linux'), ['Sqiril.Copilot_0.1.0_amd64.deb', 'Sqiril.Copilot_0.1.0_amd64.AppImage', 'Sqiril.Copilot-0.1.0-1.x86_64.rpm']);
  for (const p of PLATFORMS) for (const a of pickAssets(RELEASE, p.id)) assert.ok(!/\.(sig|json|tgz)$|tar\.gz$/.test(a.name), a.name);
});

test('downloads: Linux gets one pasteable line per file; other systems and odd names get none', () => {
  const by = (re) => pickAssets(RELEASE, 'linux').find((a) => re.test(a.name));
  const base = 'https://github.com/devaraj764/SqirilCopilot/releases/download/v0.1.0/';
  assert.equal(installCommand('linux', by(/\.deb$/)), `curl -fLO ${base}Sqiril.Copilot_0.1.0_amd64.deb && sudo apt install ./Sqiril.Copilot_0.1.0_amd64.deb`);
  assert.equal(installCommand('linux', by(/\.rpm$/)), `curl -fLO ${base}Sqiril.Copilot-0.1.0-1.x86_64.rpm && sudo dnf install ./Sqiril.Copilot-0.1.0-1.x86_64.rpm`);
  assert.equal(installCommand('linux', by(/AppImage$/)), `curl -fLO ${base}Sqiril.Copilot_0.1.0_amd64.AppImage && chmod +x Sqiril.Copilot_0.1.0_amd64.AppImage && ./Sqiril.Copilot_0.1.0_amd64.AppImage`);
  assert.equal(installCommand('windows', pickAssets(RELEASE, 'windows')[0]), null);
  assert.equal(installCommand('linux', { name: 'x; rm -rf ~.deb', url: base + 'x.deb' }), null, 'no shell characters in a file name');
  assert.equal(installCommand('linux', { name: 'a.deb', url: 'https://evil.example/a.deb' }), null, 'only github.com');
});

test('downloads: a release with no installers (the old command-line package only) offers nothing, and so does a bad address', () => {
  const old = [gh('sqiril-copilot.tgz', 1_170_000)];
  for (const p of PLATFORMS) assert.deepEqual(pickAssets(old, p.id), [], p.id);
  assert.deepEqual(pickAssets([{ name: 'Sqiril.Copilot_0.1.0_x64.dmg', url: 'https://evil.example/x.dmg' }, { name: 'Sqiril.Copilot_0.1.0_x64.dmg', url: 'javascript:alert(1)' }], 'mac-intel'), [], 'only github.com addresses');
  assert.deepEqual(pickAssets(undefined, 'windows'), []); assert.deepEqual(pickAssets(RELEASE, 'nope'), []);
});

test('downloads: the visitor\'s system comes from the browser, and a phone or Chromebook gets none', () => {
  assert.equal(detectOs('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Safari/605.1.15'), 'mac');
  assert.equal(detectOs('Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/150.0'), 'windows');
  assert.equal(detectOs('Mozilla/5.0 (X11; Linux x86_64) Chrome/150.0'), 'linux');
  for (const ua of ['Mozilla/5.0 (Linux; Android 14; Pixel 8) Chrome/150.0 Mobile', 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) Safari', 'Mozilla/5.0 (iPad; CPU OS 17_0 like Mac OS X)', 'Mozilla/5.0 (X11; CrOS x86_64 15000.0) Chrome/150.0', '', 'curl/8']) assert.equal(detectOs(ua), null, ua);
  assert.equal(humanSize(5_242_880), '5.0 MB'); assert.equal(humanSize(0), '');
});

