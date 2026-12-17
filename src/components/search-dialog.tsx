'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import {
  SearchDialog,
  SearchDialogClose,
  SearchDialogContent,
  SearchDialogFooter,
  SearchDialogHeader,
  SearchDialogIcon,
  SearchDialogInput,
  SearchDialogList,
  SearchDialogOverlay,
  TagsList,
  TagsListItem,
  type SharedProps,
} from 'fumadocs-ui/components/dialog/search';
import { useStaticSearch } from 'fumadocs-core/search/client';
import { BASE_PATH } from '@/lib/layout.shared';

const COLLECTION_TAGS = [
  { value: 'lpic', label: 'LPIC-1' },
  { value: 'ccna', label: 'CCNA' },
  { value: 'aws', label: 'AWS' },
  { value: 'ptit', label: 'PTIT' },
] as const;

const KNOWN_TAGS = new Set<string>(COLLECTION_TAGS.map((t) => t.value));

function getCollectionFromPath(pathname: string | null): string | undefined {
  if (!pathname) return undefined;
  const clean = pathname.startsWith(BASE_PATH)
    ? pathname.slice(BASE_PATH.length)
    : pathname;
  const first = clean.split('/').filter(Boolean)[0];
  return first && KNOWN_TAGS.has(first) ? first : undefined;
}

export default function StaticSearchDialog(props: SharedProps) {
  const pathname = usePathname();
  const [tag, setTag] = useState<string | undefined>(() =>
    getCollectionFromPath(pathname),
  );

  useEffect(() => {
    setTag(getCollectionFromPath(pathname));
  }, [pathname]);

  const { search, onSearchChange, isLoading, data } = useStaticSearch({
    from: `${BASE_PATH}/api/search`,
    tag,
  });

  return (
    <SearchDialog
      search={search}
      onSearchChange={onSearchChange}
      isLoading={isLoading}
      {...props}
    >
      <SearchDialogOverlay />
      <SearchDialogContent>
        <SearchDialogHeader>
          <SearchDialogIcon />
          <SearchDialogInput />
          <SearchDialogClose />
        </SearchDialogHeader>
        <SearchDialogList items={data?.items ?? null} />
        <SearchDialogFooter className="flex flex-row flex-wrap items-center justify-between gap-2">
          <TagsList tag={tag} onTagChange={setTag} allowClear>
            {COLLECTION_TAGS.map((t) => (
              <TagsListItem key={t.value} value={t.value}>
                {t.label}
              </TagsListItem>
            ))}
          </TagsList>
          {tag ? (
            <button
              type="button"
              onClick={() => setTag(undefined)}
              className="cursor-pointer text-xs text-fd-muted-foreground underline-offset-2 hover:text-fd-foreground hover:underline"
            >
              Tìm toàn site
            </button>
          ) : (
            <span className="text-xs text-fd-muted-foreground">Toàn site</span>
          )}
        </SearchDialogFooter>
      </SearchDialogContent>
    </SearchDialog>
  );
}
