export const playground = (options = {}) => ({
  name: 'playground',
  order: 30,
  async render(ctx) {
    const meta = {};
    for (const entry of ctx.entries) {
      if (entry.kind !== 'component') continue;
      meta[entry.slug] = {
        name: entry.meta?.name ?? entry.slug,
        title: entry.title ?? entry.meta?.title ?? entry.slug,
        props: (entry.props ?? []).map((prop) => ({
          name: prop.name,
          type: prop.type,
          default: prop.default ?? '',
          description: prop.description ?? '',
        })),
      };
    }
    const output = options.output ?? '.vitepress/playground/meta.ts';
    ctx.emitFile(output, `export default ${JSON.stringify(meta, null, 2)} as const;\n`);
  },
});
