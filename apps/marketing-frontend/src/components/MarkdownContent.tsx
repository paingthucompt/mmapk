import type { ReactNode } from 'react';
import { useMemo } from 'react';

export function MarkdownContent({ markdown }: { markdown: string }) {
  const nodes = useMemo(() => renderMarkdown(markdown), [markdown]);
  return (
    <div className="markdown" style={{ display: 'grid', gap: '16px', color: '#1e293b', lineHeight: 1.7 }}>
      {nodes}
    </div>
  );
}

function renderMarkdown(markdown: string): ReactNode[] {
  const lines = markdown.split(/\r?\n/);
  const nodes: ReactNode[] = [];

  let paragraphBuffer: string[] = [];
  let listBuffer: string[] = [];
  let orderedListBuffer: string[] = [];

  const flushParagraph = () => {
    if (paragraphBuffer.length) {
      nodes.push(<p key={`p-${nodes.length}`}>{paragraphBuffer.join(' ')}</p>);
      paragraphBuffer = [];
    }
  };

  const flushList = () => {
    if (listBuffer.length) {
      nodes.push(
        <ul key={`ul-${nodes.length}`}>
          {listBuffer.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      );
      listBuffer = [];
    }
  };

  const flushOrderedList = () => {
    if (orderedListBuffer.length) {
      nodes.push(
        <ol key={`ol-${nodes.length}`}>
          {orderedListBuffer.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ol>
      );
      orderedListBuffer = [];
    }
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();

    if (!line) {
      flushParagraph();
      flushList();
      continue;
    }

    if (line.startsWith('# ')) {
      flushParagraph();
      flushList();
      flushOrderedList();
      nodes.push(
        <h1 key={`h1-${nodes.length}`}>{line.substring(2).trim()}</h1>
      );
      continue;
    }

    if (line.startsWith('## ')) {
      flushParagraph();
      flushList();
      flushOrderedList();
      nodes.push(
        <h2 key={`h2-${nodes.length}`}>{line.substring(3).trim()}</h2>
      );
      continue;
    }

    if (line.startsWith('### ')) {
      flushParagraph();
      flushList();
      flushOrderedList();
      nodes.push(
        <h3 key={`h3-${nodes.length}`}>{line.substring(4).trim()}</h3>
      );
      continue;
    }

    if (line.startsWith('- ')) {
      flushParagraph();
      flushOrderedList();
      listBuffer.push(line.substring(2).trim());
      continue;
    }

    const orderedMatch = line.match(/^[0-9]+\.\s+(.*)$/);
    if (orderedMatch) {
      flushParagraph();
      flushList();
      orderedListBuffer.push(orderedMatch[1].trim());
      continue;
    }

    if (line === '---') {
      flushParagraph();
      flushList();
      flushOrderedList();
      nodes.push(<hr key={`hr-${nodes.length}`} />);
      continue;
    }

    paragraphBuffer.push(line);
  }

  flushParagraph();
  flushList();
  flushOrderedList();

  return nodes;
}
