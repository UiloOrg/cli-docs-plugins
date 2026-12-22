`@uilo/cli-docs` 的官方插件集合，提供 changelog、测试报告与演练场元数据生成；站点在 `uilo.config.ts` 直接 import 插件函数并按需安装。

## 插件

```ts
import { changelog, reports, playground } from '@uilo/cli-docs-plugins';

export default defineUiloConfig({
  docs: {
    site: {
      plugins: [
        changelog({ basePath: 'changelog', files: { 'zh-CN': 'CHANGELOG.zh-CN.md' } }),
        reports({ dataDir: 'docs/public/reports/data', basePath: 'reports' }),
        playground({ output: '.vitepress/playground/meta.ts' }),
      ],
    },
  },
});
```

- [`changelog`](#changelog)：按语言读取 `CHANGELOG.md` / `CHANGELOG.zh-CN.md`，生成页面并追加 sidebar。
- [`reports`](#reports)：读取 `index.json` 的组件覆盖率与状态，生成中英文报告页。
- [`playground`](#playground)：从核心解析出的组件 props 生成演练场 `meta.ts`，不再自行扫描源码。

## 边界

- 插件只消费 `SiteContext.entries` 与显式 options，禁止自行扫描 sources。
- 插件通过 `writePage` / `emitFile` 产出内容，核心统一写盘与校验。
- 插件失败不写半成品；[`uilo-docs check`](/zh-CN/packages/cli-docs#check) 会执行插件的 `validate` 钩子。
