import type { SVGProps } from 'react';

export type IconName = 'email' | 'linkedin' | 'github' | 'cv' | 'arrow';

const paths: Record<IconName, string> = {
  email: 'M3 5h18v14H3z M3 6l9 7 9-7',
  linkedin: 'M4 9h3v11H4z M5.5 4.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z M10 9h3v1.6c.6-1 1.8-1.8 3.4-1.8 2.6 0 3.6 1.7 3.6 4.4V20h-3v-6.2c0-1.4-.4-2.4-1.8-2.4-1.5 0-2.2 1-2.2 2.6V20h-3z',
  github:
    'M12 2.5a9.5 9.5 0 0 0-3 18.5c.5.1.6-.2.6-.5v-1.7c-2.6.6-3.2-1.2-3.2-1.2-.4-1.1-1-1.4-1-1.4-.9-.6 0-.6 0-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.1-.2-4.3-1-4.3-4.7 0-1 .4-1.9 1-2.6-.1-.2-.4-1.2.1-2.5 0 0 .8-.3 2.6 1a9 9 0 0 1 4.8 0c1.8-1.3 2.6-1 2.6-1 .5 1.3.2 2.3.1 2.5.6.7 1 1.6 1 2.6 0 3.7-2.2 4.5-4.3 4.7.3.3.6.9.6 1.8v2.6c0 .3.2.6.7.5A9.5 9.5 0 0 0 12 2.5z',
  cv: 'M12 3v12 M7 10l5 5 5-5 M5 20h14',
  arrow: 'M7 17L17 7 M8 7h9v9',
};

const filled: Partial<Record<IconName, boolean>> = { linkedin: true, github: true };

export function Icon({ name, ...rest }: { name: IconName } & SVGProps<SVGSVGElement>) {
  const isFilled = filled[name];
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      aria-hidden="true"
      fill={isFilled ? 'currentColor' : 'none'}
      stroke={isFilled ? 'none' : 'currentColor'}
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...rest}
    >
      <path d={paths[name]} />
    </svg>
  );
}
