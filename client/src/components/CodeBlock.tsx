import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

interface CodeBlockProps {
  code: string;
  language: string;
  label?: string;
}

const LANG_MAP: Record<string, string> = {
  javascript: 'javascript',
  typescript: 'typescript',
  jsx: 'jsx',
  tsx: 'tsx',
};

export function CodeBlock({ code, language, label }: CodeBlockProps) {
  const lang = LANG_MAP[language] ?? 'javascript';
  return (
    <div className="rounded-lg overflow-hidden border border-slate-700">
      {label && (
        <div className="px-4 py-1.5 bg-slate-800 text-xs text-slate-400 font-mono border-b border-slate-700">
          {label}
        </div>
      )}
      <SyntaxHighlighter
        language={lang}
        style={vscDarkPlus}
        customStyle={{
          margin: 0,
          padding: '1rem',
          background: '#0d1117',
          fontSize: '0.82rem',
          lineHeight: '1.6',
        }}
        wrapLongLines
      >
        {code}
      </SyntaxHighlighter>
    </div>
  );
}
