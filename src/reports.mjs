import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

const table = (headers, rows) =>
  [
    `| ${headers.join(' | ')} |`,
    `| ${headers.map(() => '---').join(' | ')} |`,
    ...rows.map((row) => `| ${row.join(' | ')} |`),
  ].join('\n');

export const reports = (options = {}) => ({
  name: 'reports',
  order: 20,
  async render(ctx) {
    const dataDir = options.dataDir ?? 'docs/public/reports/data';
    const basePath = options.basePath ?? 'reports';
    const index = JSON.parse(
      await readFile(join(ctx.root, dataDir, 'index.json'), 'utf8').catch(() => '{}'),
    );
    const components = Array.isArray(index.components) ? index.components : [];
    if (!components.length) return;

    for (const locale of ctx.locales) {
      const zh = locale === 'zh-CN';
      const rows = components.map((item) => {
        const name = item.name ?? item.component ?? '—';
        const coverage = item.coverage?.lines ?? item.lines ?? '—';
        const status = item.status ?? (item.failed ? 'failed' : 'passed');
        return [`\`${name}\``, `${coverage}`, status];
      });
      const title = zh ? '测试报告' : 'Test reports';
      ctx.writePage(
        `${locale === 'en-US' ? '' : `${locale}/`}${basePath}/index.md`,
        `---\ntitle: ${title}\n---\n\n# ${title}\n\n${table(
          zh ? ['组件', '覆盖率', '状态'] : ['Component', 'Coverage', 'Status'],
          rows,
        )}\n`,
      );
      ctx.addSidebar(locale, {
        text: title,
        items: [{ text: title, link: `/${locale === 'en-US' ? '' : `${locale}/`}${basePath}/` }],
      });
    }
  },
});
