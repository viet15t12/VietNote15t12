import './global.css';
import { RootProvider } from 'fumadocs-ui/provider/next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { BASE_PATH } from '@/lib/layout.shared';
import StaticSearchDialog from '@/components/search-dialog';
import {
  BilingualProvider,
  LANG_STORAGE_KEY,
} from '@/components/bilingual/bilingual-context';

const inter = Inter({
  subsets: ['latin', 'vietnamese'],
  variable: '--font-inter',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin', 'vietnamese'],
  variable: '--font-jetbrains-mono',
});

export const metadata: Metadata = {
  title: {
    default: 'VietNote15t12',
    template: '%s | VietNote15t12',
  },
  description:
    'Ghi chú học tập tập trung: LPIC-1, CCNA, AWS, PTIT — hỗ trợ song ngữ EN/VI.',
  icons: {
    icon: `${BASE_PATH}/img/favicon.svg`,
  },
  other: {
    google: 'notranslate',
  },
};

const LANG_INIT_SCRIPT = `(function(){try{var m=localStorage.getItem('${LANG_STORAGE_KEY}');if(m==='en'||m==='both'||m==='vi'){document.documentElement.dataset.langMode=m;return;}}catch(e){}document.documentElement.dataset.langMode='en';})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      translate="no"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: LANG_INIT_SCRIPT }} />
      </head>
      <body className="flex min-h-screen flex-col font-sans antialiased">
        <RootProvider
          search={{
            SearchDialog: StaticSearchDialog,
          }}
        >
          <BilingualProvider>{children}</BilingualProvider>
        </RootProvider>
      </body>
    </html>
  );
}
