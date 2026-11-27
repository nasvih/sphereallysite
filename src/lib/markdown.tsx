import { Fragment, type ReactNode } from 'react';

/**
 * Tiny, dependency-free renderer for the blog's own trusted markdown subset:
 * ## / ### headings, paragraphs, "- " lists, "1. " lists, "> " callouts,
 * **bold** and [text](url) links. Content is authored in src/content/posts.ts.
 */

const inline = (text: string): ReactNode[] => {
  const out: ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|\[(.+?)\]\((.+?)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1]) {
      out.push(<strong key={i++}>{m[1]}</strong>);
    } else {
      const href = m[3];
      const external = /^https?:\/\//.test(href);
      out.push(
        <a
          key={i++}
          href={href}
          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          {m[2]}
        </a>
      );
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
};

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');

export function Markdown({ source }: { source: string }) {
  const blocks = source.trim().split(/\n\s*\n/);
  return (
    <>
      {blocks.map((raw, idx) => {
        const block = raw.trim();
        const lines = block.split('\n').map((l) => l.trim());
        if (block.startsWith('### ')) {
          const t = block.slice(4);
          return <h3 key={idx} id={slugify(t)}>{inline(t)}</h3>;
        }
        if (block.startsWith('## ')) {
          const t = block.slice(3);
          return <h2 key={idx} id={slugify(t)}>{inline(t)}</h2>;
        }
        if (lines.every((l) => l.startsWith('- '))) {
          return (
            <ul key={idx}>
              {lines.map((l, j) => <li key={j}>{inline(l.slice(2))}</li>)}
            </ul>
          );
        }
        if (lines.every((l) => /^\d+\.\s/.test(l))) {
          return (
            <ol key={idx}>
              {lines.map((l, j) => <li key={j}>{inline(l.replace(/^\d+\.\s/, ''))}</li>)}
            </ol>
          );
        }
        if (lines.every((l) => l.startsWith('> '))) {
          return (
            <blockquote key={idx}>
              <p>{inline(lines.map((l) => l.slice(2)).join(' '))}</p>
            </blockquote>
          );
        }
        return (
          <p key={idx}>
            {lines.map((l, j) => (
              <Fragment key={j}>
                {j > 0 && ' '}
                {inline(l)}
              </Fragment>
            ))}
          </p>
        );
      })}
    </>
  );
}
