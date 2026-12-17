import type { ReactNode } from 'react';

export interface TProps {
  en: ReactNode;
  vi: ReactNode;
  inline?: boolean;
}

export function T({ en, vi, inline = false }: TProps) {
  return (
    <span
      data-bilingual-pair="true"
      data-bilingual-inline={inline ? 'true' : undefined}
    >
      <span data-lang="en">{en}</span>
      <span data-lang="vi">{vi}</span>
    </span>
  );
}
