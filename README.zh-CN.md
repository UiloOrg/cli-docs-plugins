# 文档站插件集 @uilo/cli-docs-plugins

[English](https://github.com/UiloOrg/cli-docs-plugins/blob/main/README.md) | 简体中文

为文档站提供 changelog、测试报告与演练场元数据等官方插件。

**何时使用**：文档站需要自动生成变更日志、报告页或组件演练场元数据时使用。

- 分类：文档工具链
- 起始版本：0.1.0
- 仓库：[UiloOrg/cli-docs-plugins](https://github.com/UiloOrg/cli-docs-plugins)
- 文档：[uiloorg.github.io/cli/zh-CN/packages/cli-docs-plugins](https://uiloorg.github.io/cli/zh-CN/packages/cli-docs-plugins)

## 安装

```bash
pnpm add @uilo/cli-docs-plugins
```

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
- 插件失败不写半成品；[`uilo-docs check`](https://uiloorg.github.io/cli/zh-CN/packages/cli-docs#check) 会执行插件的 `validate` 钩子。

## API

### 函数

#### `changelog`

```ts
changelog(options?: ChangelogOptions): {
  name: 'changelog';
  order: number;
  render(ctx: DocsPluginContext): Promise<void>;
}
```

| 参数       | 类型               | 默认值 | 说明 |
| ---------- | ------------------ | ------ | ---- |
| `options?` | `ChangelogOptions` | —      | —    |

**返回值**：`{
  name: 'changelog';
  order: number;
  render(ctx: DocsPluginContext): Promise<void>;
}`

#### `reports`

```ts
reports(options?: ReportsOptions): {
  name: 'reports';
  order: number;
  render(ctx: DocsPluginContext): Promise<void>;
}
```

| 参数       | 类型             | 默认值 | 说明 |
| ---------- | ---------------- | ------ | ---- |
| `options?` | `ReportsOptions` | —      | —    |

**返回值**：`{
  name: 'reports';
  order: number;
  render(ctx: DocsPluginContext): Promise<void>;
}`

#### `playground`

```ts
playground(options?: PlaygroundOptions): {
  name: 'playground';
  order: number;
  render(ctx: DocsPluginContext): Promise<void>;
}
```

| 参数       | 类型                | 默认值 | 说明 |
| ---------- | ------------------- | ------ | ---- |
| `options?` | `PlaygroundOptions` | —      | —    |

**返回值**：`{
  name: 'playground';
  order: number;
  render(ctx: DocsPluginContext): Promise<void>;
}`

### 类型定义

#### `DocsPluginContext`

| 字段         | 类型                                                                                                                                                                                                                                                       | 默认值 | 说明 |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ | ---- |
| `root`       | `string`                                                                                                                                                                                                                                                   | `—`    | —    |
| `docsDir`    | `string`                                                                                                                                                                                                                                                   | `—`    | —    |
| `locales`    | `string[]`                                                                                                                                                                                                                                                 | `—`    | —    |
| `entries`    | `{     dir: string;     slug: string;     name?: string;     title?: Record<string, string>;     kind: string;     meta?: { name?: string; title?: string };     props?: { name: string; type?: string; default?: string; description?: string }[];   }[]` | `—`    | —    |
| `writePage`  | `void`                                                                                                                                                                                                                                                     | `—`    | —    |
| `emitFile`   | `void`                                                                                                                                                                                                                                                     | `—`    | —    |
| `addSidebar` | `void`                                                                                                                                                                                                                                                     | `—`    | —    |

#### `ChangelogOptions`

| 字段        | 类型                     | 默认值 | 说明 |
| ----------- | ------------------------ | ------ | ---- |
| `basePath?` | `string`                 | `—`    | —    |
| `files?`    | `Record<string, string>` | `—`    | —    |

#### `ReportsOptions`

| 字段        | 类型     | 默认值 | 说明 |
| ----------- | -------- | ------ | ---- |
| `dataDir?`  | `string` | `—`    | —    |
| `basePath?` | `string` | `—`    | —    |

#### `PlaygroundOptions`

| 字段      | 类型     | 默认值 | 说明 |
| --------- | -------- | ------ | ---- |
| `output?` | `string` | `—`    | —    |
