import { defineDocs } from 'fumadocs-mdx/macro';
import { loader } from 'fumadocs-core/source';
import { z } from 'zod';

const docs = defineDocs({
  dir: 'content/docs',
  docs: {
    async: true,
    schema: z.object({
      title: z.string(),
      description: z.string().optional(),
      bilingual: z.boolean().optional().default(false),
      full: z.boolean().optional(),
    }),
  },
});

export const source = loader({
  baseUrl: '/',
  source: docs.toFumadocsSource(),
});
