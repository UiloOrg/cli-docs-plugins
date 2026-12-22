export interface DocsPluginContext {
  root: string;
  docsDir: string;
  locales: string[];
  entries: {
    dir: string;
    slug: string;
    name?: string;
    title?: Record<string, string>;
    kind: string;
    meta?: { name?: string; title?: string };
    props?: { name: string; type?: string; default?: string; description?: string }[];
  }[];
  writePage(file: string, content: string): void;
  emitFile(file: string, content: string): void;
  addSidebar(
    locale: string,
    group: { text: string; items: { text: string; link: string }[] },
  ): void;
}

export interface ChangelogOptions {
  basePath?: string;
  files?: Record<string, string>;
}

export interface ReportsOptions {
  dataDir?: string;
  basePath?: string;
}

export interface PlaygroundOptions {
  output?: string;
}

export declare function changelog(options?: ChangelogOptions): {
  name: 'changelog';
  order: number;
  render(ctx: DocsPluginContext): Promise<void>;
};

export declare function reports(options?: ReportsOptions): {
  name: 'reports';
  order: number;
  render(ctx: DocsPluginContext): Promise<void>;
};

export declare function playground(options?: PlaygroundOptions): {
  name: 'playground';
  order: number;
  render(ctx: DocsPluginContext): Promise<void>;
};
