import Link from 'next/link';
import { Fragment, type ReactNode } from 'react';

/** Renders a paragraph string with **bold** and [text](/href) — enough markup for the content files, no MDX needed. */
export default function RichText({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  const pattern = /\*\*(.+?)\*\*|\[(.+?)\]\((.+?)\)/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let key = 0;
  while ((match = pattern.exec(text))) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    if (match[1]) {
      parts.push(<strong key={key++}>{match[1]}</strong>);
    } else {
      const href = match[3];
      parts.push(
        /^https?:/.test(href) ? (
          <a key={key++} href={href} target="_blank" rel="noopener noreferrer">
            {match[2]}
          </a>
        ) : (
          <Link key={key++} href={href}>
            {match[2]}
          </Link>
        )
      );
    }
    last = pattern.lastIndex;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <Fragment>{parts}</Fragment>;
}

/** Strips the inline markup, for meta descriptions and structured data. */
export const plainText = (text: string) => text.replace(/\*\*(.+?)\*\*/g, '$1').replace(/\[(.+?)\]\((.+?)\)/g, '$1');
