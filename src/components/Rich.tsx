import { Fragment, type ReactNode } from 'react';
import styles from './Rich.module.less';

const TOKEN = /(\[\[.+?\]\]|\*\*.+?\*\*)/g;

/** Renders copy with [[keyword]] highlights and **bold** spans. */
export function Rich({ text }: { text: string }): ReactNode {
  return text.split(TOKEN).map((part, i) => {
    if (part.startsWith('[[') && part.endsWith(']]')) {
      return (
        <mark key={i} className={styles.keyword}>
          {part.slice(2, -2)}
        </mark>
      );
    }
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    return <Fragment key={i}>{part}</Fragment>;
  });
}
