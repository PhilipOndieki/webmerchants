import type { CalloutVariant, ContentBlock } from '@/types/learn'
import CodeBlock from './CodeBlock'
import InlineText from './InlineText'

const CALLOUT_LABEL: Record<CalloutVariant, string> = {
  rule: 'Rule',
  definition: 'Definition',
  note: 'Note',
  tip: 'Tip',
  warning: 'Warning',
}

const CALLOUT_STYLE: Record<CalloutVariant, string> = {
  rule: 'border-gold bg-gold/10',
  definition: 'border-gold/60 bg-wm-mid',
  note: 'border-wm-grey/50 bg-wm-mid',
  tip: 'border-gold-light/60 bg-wm-mid',
  warning: 'border-red-400/60 bg-red-950/20',
}

// A sub heading starts with a letter and a dot, for example "A. let".
function isSubHeading(text: string): boolean {
  return /^[A-Z]\.\s/.test(text)
}

export default function BlockRenderer({ block }: { block: ContentBlock }): React.JSX.Element {
  switch (block.type) {
    case 'heading': {
      const sub = isSubHeading(block.text)
      return sub ? (
        <h4 className="mb-3 mt-8 font-display text-xl text-gold-light">{block.text}</h4>
      ) : (
        <h3 className="mb-4 mt-14 font-display text-2xl text-wm-off lg:text-3xl">{block.text}</h3>
      )
    }
    case 'paragraph':
      return (
        <p className="my-4 font-body text-base leading-relaxed text-wm-off/90">
          <InlineText text={block.text} />
        </p>
      )
    case 'list': {
      const Tag = block.ordered ? 'ol' : 'ul'
      return (
        <Tag
          className={`my-4 space-y-2 pl-6 font-body text-base leading-relaxed text-wm-off/90 ${
            block.ordered ? 'list-decimal' : 'list-disc'
          } marker:text-gold`}
        >
          {block.items.map((item, i) => (
            <li key={i}>
              <InlineText text={item} />
            </li>
          ))}
        </Tag>
      )
    }
    case 'code':
      return (
        <CodeBlock
          language={block.language}
          code={block.code}
          output={block.output}
          caption={block.caption}
        />
      )
    case 'table':
      return (
        <div className="my-8 overflow-x-auto border border-wm-border">
          <table className="w-full min-w-[420px] border-collapse text-left font-body text-sm">
            <thead>
              <tr className="border-b border-wm-border bg-wm-mid">
                {block.headers.map((h) => (
                  <th key={h} className="px-4 py-3 text-xs font-normal uppercase tracking-[0.2em] text-gold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r} className="border-b border-wm-border last:border-b-0">
                  {row.map((cell, c) => (
                    <td key={c} className="px-4 py-3 text-wm-off/90">
                      <InlineText text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
    case 'callout':
      return (
        <aside className={`my-8 border-l-2 p-5 ${CALLOUT_STYLE[block.variant]}`}>
          <p className="mb-2 font-body text-[10px] uppercase tracking-[0.25em] text-gold">
            {block.title ?? CALLOUT_LABEL[block.variant]}
          </p>
          <p className="font-body text-base leading-relaxed text-wm-off/90">
            <InlineText text={block.text} />
          </p>
        </aside>
      )
    case 'cards':
      return (
        <div className="my-8 grid gap-px border border-wm-border bg-wm-border md:grid-cols-3">
          {block.items.map((item) => (
            <div key={item.title} className="bg-wm-dark p-6">
              <h5 className="mb-2 font-display text-lg text-gold-light">{item.title}</h5>
              <p className="font-body text-sm leading-relaxed text-wm-grey">
                <InlineText text={item.text} />
              </p>
              {item.code && (
                <pre className="mt-3 overflow-x-auto bg-wm-black p-3 font-mono text-xs text-wm-off">
                  {item.code}
                </pre>
              )}
              {item.result && <p className="mt-2 font-mono text-xs text-gold">{item.result}</p>}
            </div>
          ))}
        </div>
      )
    case 'variable-box':
      return (
        <figure className="my-8">
          <div className="flex items-stretch border border-wm-border">
            <div className="flex-1 border-r border-wm-border bg-wm-mid p-5 text-center">
              <p className="mb-1 font-body text-[10px] uppercase tracking-[0.25em] text-wm-grey">Name</p>
              <p className="font-mono text-lg text-gold-light">{block.name}</p>
            </div>
            <div className="flex-1 bg-wm-dark p-5 text-center">
              <p className="mb-1 font-body text-[10px] uppercase tracking-[0.25em] text-wm-grey">Value</p>
              <p className="font-mono text-lg text-wm-off">{block.value}</p>
            </div>
          </div>
          <figcaption className="mt-2 font-body text-xs text-wm-grey">{block.caption}</figcaption>
        </figure>
      )
  }
}
