import { defineUiloConfig } from '@uilo/config/docs';
import { cli } from '@uilo/config/rules';

export default defineUiloConfig({
  rules: cli,
  docs: {
    package: {
      title: { 'zh-CN': '文档站插件集', 'en-US': 'Docs Plugins' },
      summary: {
        'zh-CN': '为文档站提供 changelog、测试报告与演练场元数据等官方插件。',
        'en-US': 'Official docs-site plugins for changelogs, test reports and playground metadata.',
      },
      whenToUse: {
        'zh-CN': '文档站需要自动生成变更日志、报告页或组件演练场元数据时使用。',
        'en-US':
          'Use when a docs site needs generated changelogs, report pages or component playground metadata.',
      },
      kind: 'library',
      name: '@uilo/cli-docs-plugins',
      slug: 'cli-docs-plugins',
      siteId: 'cli',
      sitePath: 'packages/cli-docs-plugins',
      category: { 'zh-CN': '文档工具链', 'en-US': 'Docs Toolchain' },
      since: '0.1.0',
    },
  },
});
