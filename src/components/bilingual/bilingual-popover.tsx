'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useBilingual } from './bilingual-context';

interface PopoverState {
  items: string[];
  top: number;
  left: number;
}

const MAX_ITEMS = 10;

function collectTranslations(range: Range): string[] {
  const anc = range.commonAncestorContainer;
  const root = anc.nodeType === 1 ? (anc as Element) : anc.parentElement;
  if (!root || !root.closest('[data-bilingual-content]')) return [];
  if (root.closest('[data-lang="vi"], [data-bilingual-popover]')) return [];

  const single = root.closest('[data-bilingual-pair]');
  const candidates = single
    ? [single]
    : Array.from(root.querySelectorAll('[data-bilingual-pair]')).filter((el) =>
        range.intersectsNode(el),
      );

  const items: string[] = [];
  for (const el of candidates) {
    if (items.length >= MAX_ITEMS) break;
    const viEl = el.querySelector('[data-lang="vi"]');
    if (viEl && viEl.innerHTML.trim()) {
      items.push(viEl.innerHTML);
    }
  }
  return items;
}

export function BilingualPopover() {
  const { mode } = useBilingual();
  const [popover, setPopover] = useState<PopoverState | null>(null);
  const popoverRef = useRef<HTMLDivElement | null>(null);
  const mouseDownRef = useRef(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const hide = useCallback(() => {
    setPopover(null);
  }, []);

  const evaluateSelection = useCallback(() => {
    if (mode !== 'en') {
      setPopover(null);
      return;
    }

    const sel = window.getSelection();
    if (
      sel &&
      sel.anchorNode &&
      popoverRef.current &&
      popoverRef.current.contains(sel.anchorNode)
    ) {
      return;
    }

    if (!sel || sel.rangeCount === 0 || sel.isCollapsed || !sel.toString().trim()) {
      setPopover(null);
      return;
    }

    const range = sel.getRangeAt(0);
    const rect = range.getBoundingClientRect();
    if (rect.width === 0 && rect.height === 0) {
      setPopover(null);
      return;
    }

    const items = collectTranslations(range);
    if (items.length === 0) {
      setPopover(null);
      return;
    }

    const vw = document.documentElement.clientWidth;
    const estimatedWidth = Math.min(448, vw - 16);
    const left = Math.min(Math.max(8, rect.left), Math.max(8, vw - estimatedWidth - 8));
    const preferBelow = rect.bottom + 140 < window.innerHeight || rect.top < 120;
    const top = preferBelow ? rect.bottom + 8 : Math.max(8, rect.top - 8);

    setPopover({ items, top, left });
  }, [mode]);

  const schedule = useCallback(
    (ms: number) => {
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(evaluateSelection, ms);
    },
    [evaluateSelection],
  );

  // Flip above if rendered popover overflows bottom of viewport
  useEffect(() => {
    if (!popover || !popoverRef.current) return;
    const el = popoverRef.current;
    const rect = el.getBoundingClientRect();
    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0) return;
    const selRect = sel.getRangeAt(0).getBoundingClientRect();

    let nextTop = popover.top;
    let nextLeft = popover.left;
    const vw = document.documentElement.clientWidth;

    if (rect.right > vw - 8) {
      nextLeft = Math.max(8, vw - rect.width - 8);
    }
    if (rect.bottom > window.innerHeight - 8 && selRect.top - rect.height - 8 > 8) {
      nextTop = selRect.top - rect.height - 8;
    }

    if (nextTop !== popover.top || nextLeft !== popover.left) {
      setPopover((prev) =>
        prev ? { ...prev, top: nextTop, left: nextLeft } : null,
      );
    }
  }, [popover]);

  useEffect(() => {
    if (mode !== 'en') {
      hide();
      return;
    }

    const onMouseDown = (e: MouseEvent) => {
      if (popoverRef.current && popoverRef.current.contains(e.target as Node)) {
        return;
      }
      mouseDownRef.current = true;
      hide();
    };

    const onMouseUp = () => {
      mouseDownRef.current = false;
      schedule(15);
    };

    const onTouchEnd = () => {
      schedule(350);
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'Shift' || e.key.startsWith('Arrow')) {
        schedule(180);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') hide();
    };

    const onSelectionChange = () => {
      if (!mouseDownRef.current) schedule(320);
    };

    const onScroll = () => {
      hide();
    };

    document.addEventListener('mousedown', onMouseDown);
    document.addEventListener('mouseup', onMouseUp);
    document.addEventListener('touchend', onTouchEnd);
    document.addEventListener('keyup', onKeyUp);
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('selectionchange', onSelectionChange);
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      document.removeEventListener('mousedown', onMouseDown);
      document.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('touchend', onTouchEnd);
      document.removeEventListener('keyup', onKeyUp);
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('selectionchange', onSelectionChange);
      window.removeEventListener('scroll', onScroll);
    };
  }, [mode, hide, schedule]);

  if (!popover) return null;

  return (
    <div
      ref={popoverRef}
      data-bilingual-popover="true"
      role="note"
      aria-label="Bản dịch tiếng Việt"
      style={{ top: popover.top, left: popover.left }}
      className="fixed z-50 max-w-[min(28rem,calc(100vw-16px))] rounded-lg border border-fd-border border-l-[3px] border-l-fd-primary bg-fd-popover px-3.5 py-2.5 text-[13px] leading-relaxed text-fd-popover-foreground shadow-lg"
    >
      {popover.items.map((html, idx) => (
        <div
          key={idx}
          className={
            idx > 0 ? 'mt-2 border-t border-fd-border pt-2' : undefined
          }
        >
          <span className="mb-0.5 block text-[10px] font-semibold tracking-wider text-fd-primary uppercase">
            Tiếng Việt
          </span>
          <div
            className="[&_code]:rounded [&_code]:bg-fd-secondary [&_code]:px-1 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[0.88em]"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        </div>
      ))}
    </div>
  );
}
