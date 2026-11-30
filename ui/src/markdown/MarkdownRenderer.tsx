import React, { useState, useEffect, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import rehypeRaw from 'rehype-raw';
import rehypeSlug from 'rehype-slug';
import mermaid from 'mermaid';
import { Check, Copy, AlertCircle, Info, AlertTriangle, ShieldAlert, Sparkles } from 'lucide-react';

interface MarkdownRendererProps {
  content: string;
  className?: string;
}

const ALERT_META: Record<
  string,
  { border: string; bg: string; titleColor: string; icon: React.ReactNode }
> = {
  NOTE: {
    border: 'border-l-amber-400 border-amber-500/25',
    bg: 'bg-[#15130d]/90',
    titleColor: 'text-amber-300',
    icon: <Info size={16} className="text-amber-400 shrink-0 mt-0.5" />,
  },
  TIP: {
    border: 'border-l-emerald-400 border-emerald-500/25',
    bg: 'bg-[#0e1512]/90',
    titleColor: 'text-emerald-300',
    icon: <Sparkles size={16} className="text-emerald-400 shrink-0 mt-0.5" />,
  },
  IMPORTANT: {
    border: 'border-l-amber-500 border-amber-500/35',
    bg: 'bg-[#1a1408]/95',
    titleColor: 'text-amber-200',
    icon: <AlertCircle size={16} className="text-amber-400 shrink-0 mt-0.5" />,
  },
  WARNING: {
    border: 'border-l-orange-400 border-orange-500/30',
    bg: 'bg-[#1a110a]/90',
    titleColor: 'text-orange-300',
    icon: <AlertTriangle size={16} className="text-orange-400 shrink-0 mt-0.5" />,
  },
  CAUTION: {
    border: 'border-l-rose-500 border-rose-500/30',
    bg: 'bg-[#1a0d11]/90',
    titleColor: 'text-rose-300',
    icon: <ShieldAlert size={16} className="text-rose-400 shrink-0 mt-0.5" />,
  },
};

function extractText(children: React.ReactNode): string {
  if (typeof children === 'string' || typeof children === 'number') return String(children);
  if (Array.isArray(children)) return children.map(extractText).join('');
  if (React.isValidElement(children) && children.props?.children) {
    return extractText(children.props.children);
  }
  return '';
}

function resolveImageSrc(src?: string): string {
  if (!src) return '';
  if (src.startsWith('http://') || src.startsWith('https://') || src.startsWith('/')) {
    return src;
  }
  const clean = src.replace(/^\.\//, '');
  if (clean.includes('figures/')) {
    const filename = clean.split('figures/').pop();
    if (filename) return `/figures/${filename}`;
  }
  return src;
}

export const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ content, className = '' }) => {
  useEffect(() => {
    try {
      mermaid.initialize({
        startOnLoad: false,
        theme: 'dark',
        themeVariables: {
          darkMode: true,
          background: '#101013',
          primaryColor: '#1f1a0f',
          primaryBorderColor: '#f59e0b',
          primaryTextColor: '#fef3c7',
          secondaryColor: '#18181c',
          secondaryBorderColor: '#52525b',
          tertiaryColor: '#141418',
          lineColor: '#d97706',
          textColor: '#e4e4e7',
          fontFamily: 'Inter, system-ui, sans-serif',
        },
      });
    } catch (e) {
      console.error('Mermaid init error:', e);
    }
  }, []);

  // Process GitHub callout alerts and resolve {{fact:key|fallback}} templates
  const processedContent = React.useMemo(() => {
    return content
      .replace(/\{\{fact:[^|}]+?\|([^}]+)\}\}/g, '$1')
      .replace(/>\s*\[!NOTE\]([^\n]*)/gi, '> **NOTE:**$1')
      .replace(/>\s*\[!TIP\]([^\n]*)/gi, '> **TIP:**$1')
      .replace(/>\s*\[!IMPORTANT\]([^\n]*)/gi, '> **IMPORTANT:**$1')
      .replace(/>\s*\[!WARNING\]([^\n]*)/gi, '> **WARNING:**$1')
      .replace(/>\s*\[!CAUTION\]([^\n]*)/gi, '> **CAUTION:**$1');
  }, [content]);

  return (
    <article className={`chaos-markdown max-w-none text-zinc-200 leading-relaxed ${className}`}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[rehypeRaw, rehypeKatex, rehypeSlug]}
        components={{
          h1({ children, ...props }: any) {
            return (
              <h1
                className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white pb-3 mb-5 mt-2 border-b border-amber-500/30"
                {...props}
              >
                {children}
              </h1>
            );
          },
          h2({ children, ...props }: any) {
            return (
              <h2
                className="text-xl font-bold text-amber-300 mt-9 mb-3.5 pb-2 border-b border-amber-500/20 flex items-center gap-2.5"
                {...props}
              >
                <span className="w-1.5 h-5 rounded-full bg-amber-400 shrink-0" />
                <span>{children}</span>
              </h2>
            );
          },
          h3({ children, ...props }: any) {
            return (
              <h3 className="text-base sm:text-lg font-bold text-zinc-100 mt-6 mb-2.5" {...props}>
                {children}
              </h3>
            );
          },
          h4({ children, ...props }: any) {
            return (
              <h4 className="text-sm font-bold uppercase tracking-wider text-amber-400/90 mt-5 mb-2" {...props}>
                {children}
              </h4>
            );
          },
          p({ children }: any) {
            return <p className="my-3.5 text-sm sm:text-[15px] text-zinc-300 leading-7">{children}</p>;
          },
          ul({ children }: any) {
            return (
              <ul className="my-3.5 pl-6 space-y-1.5 list-disc marker:text-amber-400 text-sm sm:text-[15px] text-zinc-300">
                {children}
              </ul>
            );
          },
          ol({ children }: any) {
            return (
              <ol className="my-3.5 pl-6 space-y-1.5 list-decimal marker:text-amber-400 marker:font-mono text-sm sm:text-[15px] text-zinc-300">
                {children}
              </ol>
            );
          },
          li({ children }: any) {
            return <li className="leading-7 pl-1">{children}</li>;
          },
          strong({ children }: any) {
            return <strong className="font-semibold text-white">{children}</strong>;
          },
          em({ children }: any) {
            return <em className="italic text-zinc-200">{children}</em>;
          },
          hr() {
            return <hr className="my-7 border-0 h-px bg-gradient-to-r from-amber-500/40 via-zinc-700 to-transparent" />;
          },
          pre({ children }: any) {
            // CodeBlock already renders its own <pre>; pass through block code cleanly
            if (React.isValidElement(children) && (children.type === CodeBlock || children.type === MermaidBlock)) {
              return <>{children}</>;
            }
            return <>{children}</>;
          },
          code({ node, inline, className: codeClass, children, ...props }: any) {
            const match = /language-(\w+)/.exec(codeClass || '');
            const lang = match ? match[1] : '';
            const codeString = String(children).replace(/\n$/, '');
            const isBlock = !inline && (Boolean(lang) || codeString.includes('\n'));

            if (isBlock && lang === 'mermaid') {
              return <MermaidBlock chart={codeString} />;
            }

            if (isBlock) {
              return <CodeBlock language={lang || 'text'} code={codeString} />;
            }

            return (
              <code
                className="bg-[#18181d] text-amber-300 border border-amber-500/20 px-1.5 py-0.5 rounded-md text-[12px] font-mono"
                {...props}
              >
                {children}
              </code>
            );
          },
          blockquote({ children }: any) {
            const rawText = extractText(children).trim();
            const alertMatch = /^(NOTE|TIP|IMPORTANT|WARNING|CAUTION):\s*/i.exec(rawText);
            const alertType = alertMatch ? alertMatch[1].toUpperCase() : null;
            const meta = alertType ? ALERT_META[alertType] : null;

            if (meta) {
              return (
                <blockquote
                  className={`border border-l-4 ${meta.border} ${meta.bg} px-4 py-3.5 rounded-xl my-5 text-sm text-zinc-200 shadow-sm flex items-start gap-3 not-italic`}
                >
                  {meta.icon}
                  <div className="space-y-1 flex-1 min-w-0 [&>p]:my-1 [&>p]:text-sm [&>p]:leading-6 [&_strong]:text-amber-200">
                    {children}
                  </div>
                </blockquote>
              );
            }

            return (
              <blockquote className="border-l-4 border-amber-500/70 bg-[#141418] px-4 py-3 rounded-r-xl my-5 text-sm text-zinc-300 italic [&>p]:my-1">
                {children}
              </blockquote>
            );
          },
          table({ children }: any) {
            return (
              <div className="overflow-x-auto my-5 rounded-xl border border-amber-500/25 bg-[#0c0c0f] shadow-gold-sm">
                <table className="w-full text-left text-xs sm:text-sm border-collapse">{children}</table>
              </div>
            );
          },
          thead({ children }: any) {
            return <thead className="bg-[#141418] border-b border-amber-500/25">{children}</thead>;
          },
          tr({ children }: any) {
            return <tr className="border-b border-zinc-800/70 even:bg-[#111115]/60 hover:bg-amber-500/[0.04] transition-colors">{children}</tr>;
          },
          th({ children }: any) {
            return (
              <th className="text-amber-200 px-4 py-2.5 font-semibold text-xs uppercase tracking-wider whitespace-nowrap">
                {children}
              </th>
            );
          },
          td({ children }: any) {
            return <td className="px-4 py-2.5 text-zinc-300 align-top leading-6">{children}</td>;
          },
          img({ src, alt }: any) {
            const resolved = resolveImageSrc(src);
            return (
              <figure className="my-6 rounded-xl border border-amber-500/25 bg-[#0c0c0f] p-3 shadow-gold-sm">
                <img
                  src={resolved}
                  alt={alt || 'ChaosRL Figure'}
                  className="w-full max-h-[460px] object-contain rounded-lg mx-auto bg-white/95 p-2"
                  loading="lazy"
                />
                {alt && (
                  <figcaption className="mt-2.5 text-center text-xs text-zinc-400 font-medium">
                    {alt}
                  </figcaption>
                )}
              </figure>
            );
          },
          a({ href, children }: any) {
            return (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-400 hover:text-amber-300 underline decoration-amber-500/40 underline-offset-4 font-medium transition-colors"
              >
                {children}
              </a>
            );
          },
        }}
      >
        {processedContent}
      </ReactMarkdown>
    </article>
  );
};

const CodeBlock: React.FC<{ language: string; code: string }> = ({ language, code }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative group rounded-xl overflow-hidden my-5 border border-amber-500/25 bg-[#0b0b0e] shadow-gold-sm">
      <div className="flex items-center justify-between px-4 py-2 bg-[#141418] border-b border-amber-500/20 text-xs font-mono text-zinc-400">
        <span className="uppercase tracking-wider text-[10px] text-amber-300/90 font-semibold">{language}</span>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 text-xs text-zinc-400 hover:text-amber-300 transition-colors"
          title="Copy code"
        >
          {copied ? <Check size={14} className="text-amber-400" /> : <Copy size={14} />}
          <span>{copied ? 'Copied!' : 'Copy'}</span>
        </button>
      </div>
      <pre className="p-4 overflow-x-auto text-xs font-mono text-zinc-200 leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  );
};

const MermaidBlock: React.FC<{ chart: string }> = ({ chart }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [svg, setSvg] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    const id = `mermaid-${Math.random().toString(36).substr(2, 9)}`;

    mermaid
      .render(id, chart)
      .then(({ svg: renderedSvg }) => {
        if (isMounted) {
          setSvg(renderedSvg);
          setError(null);
        }
      })
      .catch((err) => {
        if (isMounted) {
          console.error('Mermaid render error:', err);
          setError('Failed to render diagram');
        }
      });

    return () => {
      isMounted = false;
    };
  }, [chart]);

  if (error) {
    return (
      <div className="p-3 my-4 text-xs text-rose-400 bg-rose-950/30 border border-rose-800 rounded-xl">
        {error}
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="my-5 p-4 bg-[#101013] border border-amber-500/25 rounded-xl flex justify-center overflow-x-auto shadow-gold-sm"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
};
