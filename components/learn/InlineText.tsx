// Renders text. Words wrapped in backticks become inline code.
export default function InlineText({ text }: { text: string }): React.JSX.Element {
  const parts = text.split(/(`[^`]+`)/g)
  return (
    <>
      {parts.map((part, i) =>
        part.length > 2 && part.startsWith('`') && part.endsWith('`') ? (
          <code
            key={i}
            className="border border-wm-border bg-wm-mid px-1.5 py-0.5 font-mono text-[0.9em] text-gold-light"
          >
            {part.slice(1, -1)}
          </code>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </>
  )
}
