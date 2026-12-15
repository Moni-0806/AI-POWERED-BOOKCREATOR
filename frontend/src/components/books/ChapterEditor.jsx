import { useRef, useState } from 'react';
import {
  Bold,
  Code,
  Columns2,
  Heading,
  Image as ImageIcon,
  Italic,
  Link as LinkIcon,
  List,
  ListChecks,
  ListOrdered,
  Maximize2,
  Minimize2,
  PanelLeft,
  PanelRight,
  Quote,
  Sparkles,
  Strikethrough,
  Type,
} from 'lucide-react';
import MarkdownPreview from './MarkdownPreview';

const TOOLBAR_ACTIONS = [
  { id: 'bold', icon: Bold, label: 'Bold (Ctrl+B)' },
  { id: 'italic', icon: Italic, label: 'Italic (Ctrl+I)' },
  { id: 'strike', icon: Strikethrough, label: 'Strikethrough' },
  { id: 'heading', icon: Heading, label: 'Heading', dividerBefore: true },
  { id: 'link', icon: LinkIcon, label: 'Insert Link (Ctrl+K)' },
  { id: 'image', icon: ImageIcon, label: 'Insert Image' },
  { id: 'code', icon: Code, label: 'Code / Code Block' },
  { id: 'quote', icon: Quote, label: 'Quote', dividerBefore: true },
  { id: 'bullet', icon: List, label: 'Bullet List' },
  { id: 'ordered', icon: ListOrdered, label: 'Numbered List' },
  { id: 'checklist', icon: ListChecks, label: 'Checklist' },
];

function applyInlineWrap(text, start, end, wrapper, placeholder) {
  const selected = text.slice(start, end);
  const beforeWrapper = text.slice(Math.max(0, start - wrapper.length), start);
  const afterWrapper = text.slice(end, end + wrapper.length);

  if (beforeWrapper === wrapper && afterWrapper === wrapper) {
    const nextText =
      text.slice(0, start - wrapper.length) +
      selected +
      text.slice(end + wrapper.length);
    return {
      text: nextText,
      selStart: start - wrapper.length,
      selEnd: end - wrapper.length,
    };
  }

  if (
    selected.startsWith(wrapper) &&
    selected.endsWith(wrapper) &&
    selected.length >= wrapper.length * 2
  ) {
    const inner = selected.slice(wrapper.length, -wrapper.length);
    const nextText = text.slice(0, start) + inner + text.slice(end);
    return { text: nextText, selStart: start, selEnd: start + inner.length };
  }

  const content = selected || placeholder;
  const nextText =
    text.slice(0, start) + wrapper + content + wrapper + text.slice(end);
  return {
    text: nextText,
    selStart: start + wrapper.length,
    selEnd: start + wrapper.length + content.length,
  };
}

function applyLineTransform(text, start, end, transformer) {
  const lineStart = text.lastIndexOf('\n', Math.max(0, start - 1)) + 1;
  const nextNewline = text.indexOf('\n', end);
  const lineEnd = nextNewline === -1 ? text.length : nextNewline;

  const block = text.slice(lineStart, lineEnd);
  const lines = block.split('\n');
  const transformed = transformer(lines).join('\n');

  const nextText = text.slice(0, lineStart) + transformed + text.slice(lineEnd);
  return {
    text: nextText,
    selStart: lineStart,
    selEnd: lineStart + transformed.length,
  };
}

export default function ChapterEditor({
  chapter,
  onChangeChapter,
  onGenerateAI,
  generatingAI,
}) {
  const [viewMode, setViewMode] = useState('split'); // 'edit' | 'split' | 'preview'
  const [expanded, setExpanded] = useState(false);
  const textareaRef = useRef(null);

  const runToolbarAction = (actionId) => {
    const el = textareaRef.current;
    const current = chapter.content || '';
    const start = el ? el.selectionStart ?? current.length : current.length;
    const end = el ? el.selectionEnd ?? current.length : current.length;

    let result;

    switch (actionId) {
      case 'bold':
        result = applyInlineWrap(current, start, end, '**', 'bold text');
        break;
      case 'italic':
        result = applyInlineWrap(current, start, end, '*', 'italic text');
        break;
      case 'strike':
        result = applyInlineWrap(current, start, end, '~~', 'strikethrough');
        break;
      case 'heading':
        result = applyLineTransform(current, start, end, (lines) =>
          lines.map((line) => {
            if (line.startsWith('### ')) return line.replace(/^###\s+/, '## ');
            if (line.startsWith('## ')) return line.replace(/^##\s+/, '# ');
            if (line.startsWith('# ')) return line.replace(/^#\s+/, '');
            return `### ${line || 'Heading'}`;
          })
        );
        break;
      case 'link': {
        const label = current.slice(start, end) || 'link text';
        const url = 'https://example.com';
        const inserted = `[${label}](${url})`;
        const urlStart = start + label.length + 3;
        result = {
          text: current.slice(0, start) + inserted + current.slice(end),
          selStart: urlStart,
          selEnd: urlStart + url.length,
        };
        break;
      }
      case 'image': {
        const alt = current.slice(start, end) || 'image description';
        const url = 'https://example.com/image.png';
        const inserted = `![${alt}](${url})`;
        const urlStart = start + alt.length + 4;
        result = {
          text: current.slice(0, start) + inserted + current.slice(end),
          selStart: urlStart,
          selEnd: urlStart + url.length,
        };
        break;
      }
      case 'code': {
        const selected = current.slice(start, end);
        if (selected.includes('\n')) {
          const wrapped = `\`\`\`\n${selected}\n\`\`\``;
          result = {
            text: current.slice(0, start) + wrapped + current.slice(end),
            selStart: start + 4,
            selEnd: start + 4 + selected.length,
          };
        } else {
          result = applyInlineWrap(current, start, end, '`', 'code');
        }
        break;
      }
      case 'quote':
        result = applyLineTransform(current, start, end, (lines) => {
          const allQuoted = lines.every((l) => l.startsWith('> '));
          return lines.map((l) =>
            allQuoted ? l.slice(2) : `> ${l || 'Quote'}`
          );
        });
        break;
      case 'bullet':
        result = applyLineTransform(current, start, end, (lines) => {
          const allBulleted = lines.every((l) => l.startsWith('- '));
          return lines.map((l) =>
            allBulleted ? l.slice(2) : `- ${l || 'List item'}`
          );
        });
        break;
      case 'ordered':
        result = applyLineTransform(current, start, end, (lines) => {
          const allOrdered = lines.every((l) => /^\d+\.\s+/.test(l));
          return lines.map((l, idx) =>
            allOrdered
              ? l.replace(/^\d+\.\s+/, '')
              : `${idx + 1}. ${l || 'List item'}`
          );
        });
        break;
      case 'checklist':
        result = applyLineTransform(current, start, end, (lines) => {
          const allChecked = lines.every((l) => /^-\s+\[[ xX]\]\s+/.test(l));
          return lines.map((l) =>
            allChecked
              ? l.replace(/^-\s+\[[ xX]\]\s+/, '')
              : `- [ ] ${l || 'Task'}`
          );
        });
        break;
      default:
        return;
    }

    if (viewMode === 'preview') {
      setViewMode('split');
    }

    onChangeChapter({ content: result.text });
    requestAnimationFrame(() => {
      if (textareaRef.current) {
        textareaRef.current.focus();
        textareaRef.current.setSelectionRange(result.selStart, result.selEnd);
      }
    });
  };

  const handleKeyDown = (e) => {
    if (!(e.ctrlKey || e.metaKey)) return;
    const key = e.key.toLowerCase();
    if (key === 'b') {
      e.preventDefault();
      runToolbarAction('bold');
    } else if (key === 'i') {
      e.preventDefault();
      runToolbarAction('italic');
    } else if (key === 'k') {
      e.preventDefault();
      runToolbarAction('link');
    }
  };

  return (
    <div
      className={
        expanded
          ? 'fixed inset-0 z-50 bg-[#FBF9F4] p-5 sm:p-8 overflow-y-auto'
          : 'space-y-5'
      }
    >
      {/* Top Editor Title + Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold text-slate-950 tracking-tight">
            Chapter Editor
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Editing: {chapter.title || 'Untitled Chapter'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="inline-flex items-center rounded-xl border border-amber-200/70 bg-white p-0.5 shadow-2xs">
            <button
              type="button"
              onClick={() =>
                setViewMode((prev) => (prev === 'preview' ? 'split' : 'edit'))
              }
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                viewMode === 'edit' || viewMode === 'split'
                  ? 'bg-emerald-50 text-[#0E6B47]'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Edit
            </button>
            <button
              type="button"
              onClick={() => setViewMode('preview')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                viewMode === 'preview'
                  ? 'bg-emerald-50 text-[#0E6B47]'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Preview
            </button>
          </div>

          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            title={expanded ? 'Exit fullscreen' : 'Fullscreen editor'}
            className="p-2 rounded-xl border border-amber-200/70 bg-white text-slate-600 hover:text-[#0E6B47] hover:bg-amber-50/60 shadow-2xs transition-colors cursor-pointer"
          >
            {expanded ? (
              <Minimize2 className="w-4 h-4" />
            ) : (
              <Maximize2 className="w-4 h-4" />
            )}
          </button>

          <button
            type="button"
            onClick={onGenerateAI}
            disabled={generatingAI}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-[#0E6B47] to-[#15803D] hover:from-[#0B5A3B] hover:to-[#116932] disabled:opacity-60 shadow-md shadow-emerald-900/20 transition-all cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>{generatingAI ? 'Generating...' : 'Generate with AI'}</span>
          </button>
        </div>
      </div>

      {/* Chapter Title Input */}
      <div>
        <label
          htmlFor="chapter-title-input"
          className="block text-xs font-semibold text-slate-700 mb-1.5"
        >
          Chapter Title
        </label>
        <input
          id="chapter-title-input"
          type="text"
          value={chapter.title || ''}
          onChange={(e) => onChangeChapter({ title: e.target.value })}
          placeholder="Chapter 1: Getting Started"
          className="w-full px-4 py-2.5 rounded-xl bg-white border border-amber-200/70 text-sm font-medium text-slate-900 shadow-2xs focus:outline-none focus:ring-3 focus:ring-emerald-600/20 focus:border-[#0E6B47] transition-all"
        />
      </div>

      {/* Markdown Editor Card */}
      <div className="bg-white border border-amber-200/70 rounded-2xl overflow-hidden shadow-[0_8px_28px_-12px_rgba(14,107,71,0.08)]">
        {/* Card Header */}
        <div className="px-4 py-2.5 border-b border-amber-100/80 flex items-center gap-2 text-xs font-semibold text-slate-700 bg-[#FCFBF7]">
          <Type className="w-3.5 h-3.5 text-[#0E6B47]" />
          <span>Markdown Editor</span>
        </div>

        {/* Formatting & View Toolbar */}
        <div className="px-3 py-2 border-b border-slate-200/80 bg-[#FCFBF7]/50 flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-0.5 flex-wrap">
            {TOOLBAR_ACTIONS.map((action) => {
              const Icon = action.icon;
              return (
                <div key={action.id} className="flex items-center">
                  {action.dividerBefore && (
                    <span className="mx-1.5 h-4 w-px bg-amber-200/70" />
                  )}
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => runToolbarAction(action.id)}
                    title={action.label}
                    aria-label={action.label}
                    className="p-1.5 rounded-lg text-slate-600 hover:text-[#0E6B47] hover:bg-emerald-50 transition-colors cursor-pointer"
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>

          <div className="flex items-center gap-1 border-l border-amber-200/70 pl-2">
            <button
              type="button"
              onClick={() => setViewMode('edit')}
              title="Editor only"
              aria-label="Editor only"
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                viewMode === 'edit'
                  ? 'bg-emerald-100/80 text-[#0E6B47]'
                  : 'text-slate-500 hover:bg-amber-50'
              }`}
            >
              <PanelLeft className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('split')}
              title="Split view"
              aria-label="Split view"
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                viewMode === 'split'
                  ? 'bg-emerald-100/80 text-[#0E6B47]'
                  : 'text-slate-500 hover:bg-amber-50'
              }`}
            >
              <Columns2 className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('preview')}
              title="Preview only"
              aria-label="Preview only"
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                viewMode === 'preview'
                  ? 'bg-emerald-100/80 text-[#0E6B47]'
                  : 'text-slate-500 hover:bg-amber-50'
              }`}
            >
              <PanelRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              title={expanded ? 'Exit fullscreen' : 'Fullscreen editor'}
              aria-label={expanded ? 'Exit fullscreen' : 'Fullscreen editor'}
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                expanded
                  ? 'bg-emerald-100/80 text-[#0E6B47]'
                  : 'text-slate-500 hover:bg-amber-50'
              }`}
            >
              {expanded ? (
                <Minimize2 className="w-3.5 h-3.5" />
              ) : (
                <Maximize2 className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>

        {/* Editor / Split / Preview Body */}
        <div
          className={`grid ${
            viewMode === 'split'
              ? 'grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-amber-100/90'
              : 'grid-cols-1'
          }`}
        >
          {(viewMode === 'edit' || viewMode === 'split') && (
            <textarea
              ref={textareaRef}
              value={chapter.content || ''}
              onChange={(e) => onChangeChapter({ content: e.target.value })}
              onKeyDown={handleKeyDown}
              placeholder="Write your chapter in Markdown or click 'Generate with AI'..."
              className="w-full min-h-[480px] p-5 sm:p-6 text-sm leading-relaxed text-slate-800 bg-white resize-y focus:outline-none font-sans placeholder:text-slate-400"
            />
          )}

          {(viewMode === 'preview' || viewMode === 'split') && (
            <div className="min-h-[480px] p-5 sm:p-6 bg-white overflow-y-auto">
              <MarkdownPreview
                chapterTitle={chapter.title}
                content={chapter.content}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
