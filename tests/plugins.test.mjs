import assert from 'node:assert/strict';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';

import { changelog, playground, reports } from '../src/index.mjs';

const createContext = (root, entries = []) => {
  const pages = [];
  const files = [];
  const sidebar = { 'en-US': [], 'zh-CN': [] };
  return {
    root,
    docsDir: join(root, 'docs'),
    locales: ['en-US', 'zh-CN'],
    entries,
    pages,
    files,
    sidebar,
    writePage(file, content) {
      pages.push({ file, content });
    },
    emitFile(file, content) {
      files.push({ file, content });
    },
    addSidebar(locale, group) {
      sidebar[locale].push(group);
    },
  };
};

test('changelog plugin writes localized pages and sidebar', async (t) => {
  const root = await mkdtemp(join(tmpdir(), 'uilo-press-plugin-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const dir = join(root, 'packages', 'demo');
  await mkdir(dir, { recursive: true });
  await writeFile(join(dir, 'CHANGELOG.md'), '## 0.1.0\n\n- init\n');
  await writeFile(join(dir, 'CHANGELOG.zh-CN.md'), '## 0.1.0\n\n- 初始化\n');

  const ctx = createContext(root, [
    { dir, slug: 'demo', name: '@uilo/demo', title: { 'en-US': 'Demo', 'zh-CN': '演示' } },
  ]);
  await changelog({ basePath: 'changelog' }).render(ctx);

  assert.ok(ctx.pages.some((page) => page.file === 'changelog/demo.md'));
  assert.ok(ctx.pages.some((page) => page.file === 'zh-CN/changelog/demo.md'));
  assert.ok(ctx.sidebar['en-US'][0].items.some((item) => item.link === '/changelog/demo'));
  assert.ok(ctx.sidebar['zh-CN'][0].items.some((item) => item.link === '/zh-CN/changelog/demo'));
});

test('playground plugin emits meta from parsed component props', async (t) => {
  const root = await mkdtemp(join(tmpdir(), 'uilo-press-plugin-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const ctx = createContext(root, [
    {
      dir: root,
      slug: 'button',
      kind: 'component',
      meta: { name: 'UButton', title: '按钮' },
      props: [{ name: 'disabled', type: 'boolean', default: 'false', description: '禁用' }],
    },
    { dir: root, slug: 'clipboard', kind: 'library' },
  ]);

  await playground({ output: 'playground/meta.ts' }).render(ctx);

  assert.equal(ctx.files.length, 1);
  assert.equal(ctx.files[0].file, 'playground/meta.ts');
  assert.match(ctx.files[0].content, /UButton/);
  assert.match(ctx.files[0].content, /disabled/);
  assert.doesNotMatch(ctx.files[0].content, /clipboard/);
});

test('reports plugin renders a coverage table from report data', async (t) => {
  const root = await mkdtemp(join(tmpdir(), 'uilo-press-plugin-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const dataDir = join(root, 'docs', 'public', 'reports', 'data');
  await mkdir(dataDir, { recursive: true });
  await writeFile(
    join(dataDir, 'index.json'),
    JSON.stringify({ components: [{ name: 'button', coverage: { lines: 91 }, status: 'passed' }] }),
  );
  const ctx = createContext(root);

  await reports({ dataDir: 'docs/public/reports/data' }).render(ctx);

  assert.ok(ctx.pages.some((page) => page.file === 'reports/index.md'));
  assert.ok(ctx.pages.some((page) => page.file === 'zh-CN/reports/index.md'));
  assert.match(ctx.pages[0].content, /button/);
  assert.match(ctx.pages[0].content, /91/);
});
