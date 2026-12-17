import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';

export const BASE_PATH = '/VietNote15t12';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <span className="inline-flex items-center gap-2 font-semibold tracking-tight">
          <img
            src={`${BASE_PATH}/img/logo.svg`}
            alt="VietNote15t12"
            className="size-6 shrink-0"
          />
          <span>VietNote15t12</span>
        </span>
      ),
    },
    githubUrl: 'https://github.com/viet15t12/VietNote15t12',
  };
}

export function homeOptions(): BaseLayoutProps {
  return {
    ...baseOptions(),
    links: [
      { text: 'LPIC-1', url: '/lpic', active: 'nested-url' },
      { text: 'CCNA', url: '/ccna', active: 'nested-url' },
      { text: 'AWS', url: '/aws', active: 'nested-url' },
      { text: 'PTIT', url: '/ptit', active: 'nested-url' },
      {
        text: 'TurtleDeck Exam',
        url: 'https://github.com/viet15t12/TurtleDeck_exam',
        external: true,
      },
      {
        text: 'TurtleDeck',
        url: 'https://github.com/viet15t12/TurtleDeck',
        external: true,
      },
    ],
  };
}
