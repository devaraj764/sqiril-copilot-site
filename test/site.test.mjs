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
