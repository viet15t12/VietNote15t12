'use client';

import { useEffect } from 'react';
import { useBilingual } from './bilingual-context';
import { BilingualPopover } from './bilingual-popover';
import { BilingualSwitcher } from './bilingual-switcher';

export function BilingualPageMarker({ enabled }: { enabled: boolean }) {
  const { mode, setIsBilingualPage } = useBilingual();

  useEffect(() => {
    setIsBilingualPage(enabled);
    return () => setIsBilingualPage(false);
  }, [enabled, setIsBilingualPage]);

  if (!enabled) return null;

  return (
    <>
      <div className="sticky top-14 z-20 -mt-2 mb-2 flex items-center justify-between gap-3 rounded-lg border border-fd-border/80 bg-fd-background/85 px-3 py-1.5 backdrop-blur-md md:top-3">
        <span className="truncate text-xs text-fd-muted-foreground">
          {mode === 'en'
            ? 'Chế độ tiếng Anh · Bôi đen câu để xem bản dịch tiếng Việt'
            : mode === 'both'
              ? 'Chế độ song ngữ Anh – Việt'
              : 'Chế độ tiếng Việt'}
        </span>
        <BilingualSwitcher />
      </div>
      <BilingualPopover />
    </>
  );
}
