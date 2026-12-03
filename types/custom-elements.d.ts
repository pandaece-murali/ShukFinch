import type { DetailedHTMLProps, HTMLAttributes } from 'react';

declare global {
  namespace JSX {
    interface IntrinsicElements {
      'tv-ticker-tape': DetailedHTMLProps<
        HTMLAttributes<HTMLElement> & {
          symbols?: string;
          theme?: 'light' | 'dark';
          'disable-scroll'?: boolean;
        },
        HTMLElement
      >;
    }
  }
}
