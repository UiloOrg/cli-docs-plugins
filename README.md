# Docs Plugins @uilo/cli-docs-plugins

English | [简体中文](https://github.com/UiloOrg/cli-docs-plugins/blob/main/README.zh-CN.md)

Official docs-site plugins for changelogs, test reports and playground metadata.

**When to use**：Use when a docs site needs generated changelogs, report pages or component playground metadata.

- Category: Docs Toolchain
- Since: 0.1.0
- Repository: [UiloOrg/cli-docs-plugins](https://github.com/UiloOrg/cli-docs-plugins)
- Documentation: [uiloorg.github.io/cli/packages/cli-docs-plugins](https://uiloorg.github.io/cli/packages/cli-docs-plugins)

## Install

```bash
pnpm add @uilo/cli-docs-plugins
```

## Plugins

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

- [`changelog`](#changelog): reads `CHANGELOG.md` / `CHANGELOG.zh-CN.md` per locale, writes pages and appends a sidebar group.
- [`reports`](#reports): reads component coverage and status from `index.json` and renders localized report pages.
- [`playground`](#playground): builds playground `meta.ts` from the props parsed by the core instead of scanning sources again.

## Boundaries

- Plugins only consume `SiteContext.entries` and explicit options and never scan sources themselves.
- Plugins produce content through `writePage` / `emitFile`; the core writes and validates once.
- A failing plugin leaves no partial output; [`uilo-docs check`](https://uiloorg.github.io/cli/packages/cli-docs#check) runs plugin `validate` hooks.

## API

### Functions

#### `changelog`

```ts
changelog(options?: ChangelogOptions): {
  name: 'changelog';
  order: number;
  render(ctx: DocsPluginContext): Promise<void>;
}
```

| Parameter  | Type               | Default | Description |
| ---------- | ------------------ | ------- | ----------- |
| `options?` | `ChangelogOptions` | —       | —           |

**Returns**：`{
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

| Parameter  | Type             | Default | Description |
| ---------- | ---------------- | ------- | ----------- |
| `options?` | `ReportsOptions` | —       | —           |

**Returns**：`{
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

| Parameter  | Type                | Default | Description |
| ---------- | ------------------- | ------- | ----------- |
| `options?` | `PlaygroundOptions` | —       | —           |

**Returns**：`{
  name: 'playground';
  order: number;
  render(ctx: DocsPluginContext): Promise<void>;
}`

### Type definitions

#### `DocsPluginContext`

| Field        | Type                                                                                                                                                                                                                                                       | Default | Description |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- | ----------- |
| `root`       | `string`                                                                                                                                                                                                                                                   | `—`     | —           |
| `docsDir`    | `string`                                                                                                                                                                                                                                                   | `—`     | —           |
| `locales`    | `string[]`                                                                                                                                                                                                                                                 | `—`     | —           |
| `entries`    | `{     dir: string;     slug: string;     name?: string;     title?: Record<string, string>;     kind: string;     meta?: { name?: string; title?: string };     props?: { name: string; type?: string; default?: string; description?: string }[];   }[]` | `—`     | —           |
| `writePage`  | `void`                                                                                                                                                                                                                                                     | `—`     | —           |
| `emitFile`   | `void`                                                                                                                                                                                                                                                     | `—`     | —           |
| `addSidebar` | `void`                                                                                                                                                                                                                                                     | `—`     | —           |

#### `ChangelogOptions`

| Field       | Type                     | Default | Description |
| ----------- | ------------------------ | ------- | ----------- |
| `basePath?` | `string`                 | `—`     | —           |
| `files?`    | `Record<string, string>` | `—`     | —           |

#### `ReportsOptions`

| Field       | Type     | Default | Description |
| ----------- | -------- | ------- | ----------- |
| `dataDir?`  | `string` | `—`     | —           |
| `basePath?` | `string` | `—`     | —           |

#### `PlaygroundOptions`

| Field     | Type     | Default | Description |
| --------- | -------- | ------- | ----------- |
| `output?` | `string` | `—`     | —           |
