import { defineConfig } from 'fumadocs-mdx/config';
import rehypeKatex from 'rehype-katex';
import remarkMath from 'remark-math';
import { remarkBilingual } from './src/lib/remark-bilingual';

export default defineConfig({
  mdxOptions: {
    remarkImageOptions: false,
    remarkPlugins: [remarkMath, remarkBilingual],
    rehypePlugins: (v) => [[rehypeKatex, { strict: false }], ...v],
  },
});
