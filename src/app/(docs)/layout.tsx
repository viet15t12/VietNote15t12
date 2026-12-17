import type { ReactNode } from 'react';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { baseOptions } from '@/lib/layout.shared';
import { source } from '@/lib/source';

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <DocsLayout
      tree={source.pageTree}
      {...baseOptions()}
      sidebar={{
        footer: (
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-fd-muted-foreground">
            <a
              href="https://github.com/viet15t12/VietNote15t12"
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-fd-foreground"
            >
              Mã nguồn
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="https://github.com/viet15t12/TurtleDeck_exam"
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-fd-foreground"
            >
              TurtleDeck Exam
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="https://github.com/viet15t12/TurtleDeck"
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-fd-foreground"
            >
              TurtleDeck
            </a>
          </div>
        ),
      }}
    >
      {children}
    </DocsLayout>
  );
}
