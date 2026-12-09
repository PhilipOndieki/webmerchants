import type { Exercise, ExerciseType } from '@/types/learn'
import BlockRenderer from './BlockRenderer'
import InlineText from './InlineText'

const TYPE_LABEL: Record<ExerciseType, string> = {
  'predict-output': 'Predict the output',
  identify: 'Identify',
  'fix-bug': 'Fix the bug',
  'write-code': 'Write code',
}

// Hints and solutions use <details>. No JavaScript is needed.
export default function ExerciseCard({ exercise }: { exercise: Exercise }): React.JSX.Element {
  return (
    <article id={exercise.id} className="my-10 scroll-mt-28 border border-wm-border bg-wm-dark p-6 lg:p-8">
      <p className="mb-2 font-body text-[10px] uppercase tracking-[0.25em] text-gold">
        Exercise {exercise.number} · {TYPE_LABEL[exercise.type]}
      </p>
      <h3 className="mb-4 font-display text-2xl text-wm-off">{exercise.title}</h3>

      {exercise.prompt.map((block, i) => (
        <BlockRenderer key={i} block={block} />
      ))}

      <div className="mt-6 space-y-3">
        {exercise.hints.map((hint, i) => (
          <details key={i} className="group border border-wm-border bg-wm-mid">
            <summary className="cursor-pointer list-none px-4 py-3 font-body text-sm text-gold hover:text-gold-light">
              Hint {i + 1}
            </summary>
            <p className="border-t border-wm-border px-4 py-3 font-body text-sm leading-relaxed text-wm-off/90">
              <InlineText text={hint} />
            </p>
          </details>
        ))}

        <details className="group border border-gold/50 bg-wm-mid">
          <summary className="cursor-pointer list-none px-4 py-3 font-body text-sm uppercase tracking-[0.2em] text-gold hover:text-gold-light">
            Show solution (try first)
          </summary>
          <div className="border-t border-wm-border px-4 pb-2">
            {exercise.solution.map((block, i) => (
              <BlockRenderer key={i} block={block} />
            ))}
          </div>
        </details>
      </div>
    </article>
  )
}
