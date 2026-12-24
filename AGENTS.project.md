# @uilo/cli-docs-plugins — 子项目规则

> 本文件只写本仓差异与强制红线，不复制通用规则。

## 差异

- 定位：`@uilo/cli-press` 官方插件集合，提供 changelog、reports、playground 元数据生成。
- 命令：`pnpm install`、`pnpm test`、`pnpm lint`、`pnpm format:check`、`pnpm test:rules`、`pnpm ci`

## 强制红线

- 插件只消费 `SiteContext.entries` 与显式 options，不自行扫描源码。
- 内容通过 `writePage` / `emitFile` 产出，不直接写盘；失败不得留下半成品。
