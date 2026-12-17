'use client';

import { useBilingual, type LangMode } from './bilingual-context';

const MODES: Array<{ id: LangMode; label: string; title: string }> = [
  {
    id: 'en',
    label: 'EN',
    title: 'Tiếng Anh (bôi đen để xem bản dịch tiếng Việt)',
  },
  {
    id: 'both',
    label: 'EN/VI',
    title: 'Song ngữ Anh - Việt',
  },
  {
    id: 'vi',
    label: 'VI',
    title: 'Tiếng Việt',
  },
];

export function BilingualSwitcher() {
  const { mode, setMode, isBilingualPage } = useBilingual();

  if (!isBilingualPage) return null;

  return (
    <div
      role="group"
      aria-label="Chế độ ngôn ngữ"
      className="inline-flex shrink-0 items-center gap-0.5 rounded-full border border-fd-border bg-fd-secondary/70 p-0.5"
    >
      {MODES.map((m) => {
        const active = mode === m.id;
        return (
          <button
            key={m.id}
            type="button"
            title={m.title}
            aria-pressed={active}
            onClick={() => setMode(m.id)}
            className={`cursor-pointer rounded-full px-2.5 py-0.5 text-[11px] font-semibold tracking-wide transition-colors ${
              active
                ? 'bg-fd-primary text-fd-primary-foreground shadow-xs'
                : 'text-fd-muted-foreground hover:text-fd-foreground'
            }`}
          >
            {m.label}
          </button>
        );
      })}
    </div>
  );
}
