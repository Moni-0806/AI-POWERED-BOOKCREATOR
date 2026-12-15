function renderInline(text) {
  const parts = [];
  const tokenRegex =
    /(!\[[^\]]*\]\([^)]+\)|\*\*[^*]+\*\*|~~[^~]+~~|\*[^*]+\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
  let lastIndex = 0;
  let match;
  let key = 0;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }

    const token = match[0];
    if (token.startsWith('![')) {
      const imgMatch = token.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
      if (imgMatch) {
        parts.push(
          <img
            key={key++}
            src={imgMatch[2]}
            alt={imgMatch[1] || 'Chapter image'}
            className="my-2 max-w-full rounded-lg border border-amber-200/70 shadow-2xs"
          />
        );
      } else {
        parts.push(token);
      }
    } else if (token.startsWith('**') && token.endsWith('**')) {
      parts.push(
        <strong key={key++} className="font-bold text-slate-950">
          {token.slice(2, -2)}
        </strong>
      );
    } else if (token.startsWith('~~') && token.endsWith('~~')) {
      parts.push(
        <del key={key++} className="line-through text-slate-400">
          {token.slice(2, -2)}
        </del>
      );
    } else if (token.startsWith('*') && token.endsWith('*')) {
      parts.push(
        <em key={key++} className="italic">
          {token.slice(1, -1)}
        </em>
      );
    } else if (token.startsWith('`') && token.endsWith('`')) {
      parts.push(
        <code
          key={key++}
          className="px-1.5 py-0.5 rounded bg-amber-50 text-amber-900 border border-amber-200/60 text-xs font-mono"
        >
          {token.slice(1, -1)}
        </code>
      );
    } else if (token.startsWith('[')) {
      const linkMatch = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (linkMatch) {
        parts.push(
          <a
            key={key++}
            href={linkMatch[2]}
            target="_blank"
            rel="noreferrer"
            className="text-[#0E6B47] underline hover:text-[#B45309]"
          >
            {linkMatch[1]}
          </a>
        );
      } else {
        parts.push(token);
      }
    }

    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts;
}

export default function MarkdownPreview({
  chapterTitle,
  content,
  fontSize,
  className = '',
}) {
  const lines = (content || '').split(/\r?\n/);
  const blocks = [];
  let inCodeBlock = false;
  let codeLines = [];

  lines.forEach((rawLine, idx) => {
    const trimmed = rawLine.trim();

    if (trimmed.startsWith('```')) {
      if (!inCodeBlock) {
        inCodeBlock = true;
        codeLines = [];
      } else {
        blocks.push(
          <pre
            key={`code-${idx}`}
            className="p-3.5 rounded-lg bg-[#07140F] text-slate-100 text-xs font-mono overflow-x-auto border border-emerald-900/40"
          >
            <code>{codeLines.join('\n')}</code>
          </pre>
        );
        inCodeBlock = false;
        codeLines = [];
      }
      return;
    }

    if (inCodeBlock) {
      codeLines.push(rawLine);
      return;
    }

    if (!trimmed) {
      blocks.push(<div key={idx} className="h-1" />);
      return;
    }

    if (/^(-{3,}|\*{3,})$/.test(trimmed)) {
      blocks.push(<hr key={idx} className="border-amber-200/70 my-4" />);
      return;
    }

    if (trimmed.startsWith('### ')) {
      blocks.push(
        <h3
          key={idx}
          className="text-base font-bold text-slate-950 pt-2 leading-snug"
        >
          {renderInline(trimmed.slice(4))}
        </h3>
      );
      return;
    }

    if (trimmed.startsWith('## ')) {
      blocks.push(
        <h2
          key={idx}
          className="text-lg font-bold text-slate-950 pt-2 leading-snug"
        >
          {renderInline(trimmed.slice(3))}
        </h2>
      );
      return;
    }

    if (trimmed.startsWith('# ')) {
      blocks.push(
        <h1
          key={idx}
          className="text-xl font-extrabold text-slate-950 pt-2 leading-snug"
        >
          {renderInline(trimmed.slice(2))}
        </h1>
      );
      return;
    }

    if (trimmed.startsWith('> ')) {
      blocks.push(
        <blockquote
          key={idx}
          className="border-l-3 border-amber-500 pl-3.5 py-0.5 italic text-slate-600 bg-amber-50/50 rounded-r"
        >
          {renderInline(trimmed.slice(2))}
        </blockquote>
      );
      return;
    }

    const checklistMatch = trimmed.match(/^-\s+\[( |x|X)\]\s+(.*)$/);
    if (checklistMatch) {
      const checked = checklistMatch[1].toLowerCase() === 'x';
      blocks.push(
        <div key={idx} className="flex items-start gap-2 pl-2">
          <span
            className={`mt-1 w-4 h-4 rounded border flex items-center justify-center text-[10px] shrink-0 ${
              checked
                ? 'bg-[#0E6B47] border-[#0E6B47] text-white'
                : 'border-slate-300 bg-white'
            }`}
          >
            {checked ? '✓' : ''}
          </span>
          <span className={checked ? 'line-through text-slate-400' : ''}>
            {renderInline(checklistMatch[2])}
          </span>
        </div>
      );
      return;
    }

    if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
      blocks.push(
        <div key={idx} className="flex items-start gap-2 pl-2">
          <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#0E6B47] shrink-0" />
          <span>{renderInline(trimmed.slice(2))}</span>
        </div>
      );
      return;
    }

    if (/^\d+\.\s+/.test(trimmed)) {
      const numMatch = trimmed.match(/^(\d+\.)\s+(.*)$/);
      blocks.push(
        <div key={idx} className="flex items-start gap-2 pl-2">
          <span className="font-semibold text-[#0E6B47] shrink-0">
            {numMatch?.[1]}
          </span>
          <span>{renderInline(numMatch?.[2] || '')}</span>
        </div>
      );
      return;
    }

    blocks.push(<p key={idx}>{renderInline(trimmed)}</p>);
  });

  if (inCodeBlock && codeLines.length > 0) {
    blocks.push(
      <pre
        key="code-unclosed"
        className="p-3.5 rounded-lg bg-[#07140F] text-slate-100 text-xs font-mono overflow-x-auto border border-emerald-900/40"
      >
        <code>{codeLines.join('\n')}</code>
      </pre>
    );
  }

  return (
    <div
      style={fontSize ? { fontSize: `${fontSize}px`, lineHeight: 1.75 } : undefined}
      className={`space-y-4 leading-relaxed text-slate-800 ${
        fontSize ? '' : 'text-sm'
      } ${className}`}
    >
      {chapterTitle && (
        <h2 className="text-xl font-bold text-slate-950 leading-snug">
          {chapterTitle}
        </h2>
      )}

      {blocks}
    </div>
  );
}
