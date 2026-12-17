'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';

export type LangMode = 'en' | 'both' | 'vi';

export const LANG_STORAGE_KEY = 'vietnote-lang-mode';

function isLangMode(v: unknown): v is LangMode {
  return v === 'en' || v === 'both' || v === 'vi';
}

interface BilingualContextValue {
  mode: LangMode;
  setMode: (mode: LangMode) => void;
  isBilingualPage: boolean;
  setIsBilingualPage: (value: boolean) => void;
}

const BilingualContext = createContext<BilingualContextValue | null>(null);

export function BilingualProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<LangMode>('en');
  const [isBilingualPage, setIsBilingualPage] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (isLangMode(saved)) {
        setModeState(saved);
        document.documentElement.dataset.langMode = saved;
        return;
      }
    } catch {
      // ignore storage errors
    }
    document.documentElement.dataset.langMode = 'en';
  }, []);

  const setMode = useCallback((next: LangMode) => {
    setModeState(next);
    document.documentElement.dataset.langMode = next;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  }, []);

  return (
    <BilingualContext.Provider
      value={{ mode, setMode, isBilingualPage, setIsBilingualPage }}
    >
      {children}
    </BilingualContext.Provider>
  );
}

export function useBilingual() {
  const ctx = useContext(BilingualContext);
  if (!ctx) {
    throw new Error('useBilingual must be used inside BilingualProvider');
  }
  return ctx;
}
