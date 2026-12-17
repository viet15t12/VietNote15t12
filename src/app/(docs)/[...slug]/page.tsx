import { source } from '@/lib/source';
import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
} from 'fumadocs-ui/layouts/docs/page';
import defaultMdxComponents from 'fumadocs-ui/mdx';
import { notFound } from 'next/navigation';
import type { ComponentPropsWithoutRef } from 'react';
import type { Metadata } from 'next';
import { BilingualPageMarker } from '@/components/bilingual/bilingual-page-marker';
import { T } from '@/components/bilingual/t';
import { BASE_PATH } from '@/lib/layout.shared';

function MdxImage({ src, alt, ...props }: ComponentPropsWithoutRef<'img'>) {
  const resolvedSrc =
    typeof src === 'string' &&
    src.startsWith('/') &&
    !src.startsWith(`${BASE_PATH}/`)
      ? `${BASE_PATH}${src}`
      : src;

  return (
    <img
      src={resolvedSrc}
      alt={alt ?? ''}
      loading="lazy"
      decoding="async"
      {...props}
    />
  );
}

interface PageProps {
  params: Promise<{ slug: string[] }>;
}

export default async function Page(props: PageProps) {
  const params = await props.params;
  const page = source.getPage(params.slug);
  if (!page) notFound();

  const { body: MDX, toc } = await page.data.load();
  const isBilingual = Boolean(page.data.bilingual);

  return (
    <DocsPage toc={toc} full={page.data.full}>
      <BilingualPageMarker enabled={isBilingual} />
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsDescription>{page.data.description}</DocsDescription>
      <DocsBody>
        <div data-bilingual-content={isBilingual ? 'true' : undefined}>
          <MDX components={{ ...defaultMdxComponents, T, img: MdxImage }} />
        </div>
      </DocsBody>
    </DocsPage>
  );
}

export async function generateStaticParams() {
  return source
    .generateParams()
    .filter((params) => params.slug && params.slug.length > 0);
}

export async function generateMetadata(props: PageProps): Promise<Metadata> {
  const params = await props.params;
  const page = source.getPage(params.slug);
  if (!page) notFound();

  return {
    title: page.data.title,
    description: page.data.description,
  };
}
