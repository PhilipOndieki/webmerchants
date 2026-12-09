import type { CodeLanguage } from '@/types/learn'

// Regex literal on purpose. Building it from strings broke in the production build.
// Groups: 1 comment, 2 string, 3 keyword, 4 number, 5 console
const JS_PATTERN =
  /(\/\/[^\n]*)|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|`(?:[^`\\]|\\.)*`)|\b(let|const|var|function|return|if|else|for|while|new|typeof|true|false|null|undefined|NaN)\b|\b(\d+(?:\.\d+)?n?)\b|\b(console)\b/g

const CLASS_BY_GROUP: Record<number, string> = {
  1: 'text-wm-grey italic',
  2: 'text-gold-light',
  3: 'text-gold',
  4: 'text-wm-off',
  5: 'text-wm-off',
}

function highlightJs(code: string): React.JSX.Element[] {
  const out: React.JSX.Element[] = []
  let last = 0
  let key = 0
  for (const m of code.matchAll(JS_PATTERN)) {
    const index = m.index ?? 0
    if (index > last) out.push(<span key={key++}>{code.slice(last, index)}</span>)
    let cls = ''
    for (let g = 1; g <= 5; g++) {
      if (m[g] !== undefined) {
        cls = CLASS_BY_GROUP[g] ?? ''
        break
      }
    }
    out.push(
      <span key={key++} className={cls}>
        {m[0]}
      </span>
    )
    last = index + m[0].length
  }
  if (last < code.length) out.push(<span key={key++}>{code.slice(last)}</span>)
  return out
}

function highlightHtml(code: string): React.JSX.Element[] {
  return code.split(/(<\/?[a-zA-Z][^>]*>)/g).map((part, i) =>
    part.startsWith('<') ? (
      <span key={i} className="text-gold">
        {part}
      </span>
    ) : (
      <span key={i}>{part}</span>
    )
  )
}

export function highlight(code: string, language: CodeLanguage): React.JSX.Element[] {
  if (language === 'javascript') return highlightJs(code)
  if (language === 'html') return highlightHtml(code)
  return [<span key={0}>{code}</span>]
}
