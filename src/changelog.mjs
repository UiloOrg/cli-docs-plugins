import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

const localePath = (locale, path) => (locale === 'en-US' ? path : `${locale}/${path}`);

const titleOf = (entry, locale) => entry.title?.[locale] || entry.name || entry.slug;

const changelogFile = (locale, files) =>
  files?.[locale] ?? (locale === 'zh-CN' ? 'CHANGELOG.zh-CN.md' : 'CHANGELOG.md');

const renderLocale = async (ctx, locale, options) => {
  const basePath = options.basePath ?? 'changelog';
  const items = [];
  for (const entry of ctx.entries) {
    const source = await readFile(
      join(entry.dir, changelogFile(locale, options.files)),
      'utf8',
    ).catch(() => '');
    if (!source.trim()) continue;
    const title = titleOf(entry, locale);
    const path = `${basePath}/${entry.slug}`;
    ctx.writePage(
      `${localePath(locale, path)}.md`,
      `---\ntitle: ${title}\n---\n\n# ${title}\n\n${source.trim()}\n`,
    );
    items.push({
      text: title,
      link: `/${locale === 'en-US' ? '' : `${locale}/`}${path}`,
    });
  }
  if (items.length) {
    ctx.addSidebar(locale, {
      text: locale === 'zh-CN' ? '更新日志' : 'Changelog',
      items,
    });
  }
};

export const changelog = (options = {}) => ({
  name: 'changelog',
  order: 10,
  async render(ctx) {
    for (const locale of ctx.locales) {
      await renderLocale(ctx, locale, options);
    }
  },
});
