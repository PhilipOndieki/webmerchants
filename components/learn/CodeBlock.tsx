import type { CodeLanguage } from '@/types/learn'
import { highlight } from './highlight'

interface CodeBlockProps {
  language: CodeLanguage
  code: string
  output?: string
  caption?: string
}

// No copy button on purpose. The course rule is: type every example yourself.
export default function CodeBlock({ language, code, output, caption }: CodeBlockProps): React.JSX.Element {
  return (
    <figure className="my-8">
      <div className="border border-wm-border bg-wm-dark">
        <div className="flex items-center justify-between border-b border-wm-border px-4 py-2">
          <span className="font-body text-[10px] uppercase tracking-[0.25em] text-wm-grey">
            {language === 'text' ? 'output' : language}
          </span>
        </div>
        <pre className="overflow-x-auto p-4 font-mono text-sm leading-relaxed text-wm-off">
          <code>{highlight(code, language)}</code>
        </pre>
        {output !== undefined && (
          <div className="border-t border-wm-border bg-wm-black px-4 py-3">
            <p className="mb-1 font-body text-[10px] uppercase tracking-[0.25em] text-gold">Output</p>
            <pre className="overflow-x-auto font-mono text-sm text-wm-grey">{output}</pre>
          </div>
        )}
      </div>
      {caption && <figcaption className="mt-2 font-body text-xs text-wm-grey">{caption}</figcaption>}
    </figure>
  )
}
