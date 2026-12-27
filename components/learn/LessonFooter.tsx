'use client'

// components/learn/LessonFooter.tsx
// Bottom of a lesson: Previous, Mark as done, Next.
// It also saves "last opened lesson" when the page loads.

import Link from 'next/link'
import { useEffect } from 'react'
import type { DayLink } from '@/types/learn'
import { lessonId, useProgress } from './useProgress'

function lessonPath(week: number, day: number): string {
  return `/learn/project-js/week-${week}/day-${day}`
}

interface Props {
  week: number
  day: number
  prev: DayLink | null
  next: DayLink | null
}

export default function LessonFooter({ week, day, prev, next }: Props): React.JSX.Element {
  const id = lessonId(week, day)
  const { done, ready, toggleDone, setLast } = useProgress()

  useEffect(() => {
    setLast(id)
  }, [id, setLast])

  const isDone = ready && done.has(id)

  return (
    <div className="mt-16 border-t border-wm-border pt-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        {prev ? (
          <Link
            href={lessonPath(prev.week, prev.day)}
            className="border border-wm-border px-6 py-4 text-center font-body text-xs uppercase tracking-[0.2em] text-gold transition-colors hover:border-gold"
          >
            Previous: Week {prev.week} Day {prev.day}
          </Link>
        ) : (
          <span />
        )}

        <button
          type="button"
          onClick={() => toggleDone(id)}
          aria-pressed={isDone}
          className={`px-6 py-4 font-body text-xs uppercase tracking-[0.2em] transition-colors ${
            isDone
              ? 'border border-gold text-gold hover:bg-wm-dark'
              : 'bg-gold font-semibold text-wm-black hover:bg-gold-light'
          }`}
        >
          {isDone ? 'Done ✓ Undo' : 'Mark as done'}
        </button>

        {next ? (
          <Link
            href={lessonPath(next.week, next.day)}
            className={`px-6 py-4 text-center font-body text-xs uppercase tracking-[0.2em] transition-colors ${
              isDone
                ? 'bg-gold font-semibold text-wm-black hover:bg-gold-light'
                : 'border border-wm-border text-gold hover:border-gold'
            }`}
          >
            Next: Week {next.week} Day {next.day}
          </Link>
        ) : (
          <span />
        )}
      </div>

      <p className="mt-8 text-center">
        <Link
          href="/learn/project-js"
          className="font-body text-xs uppercase tracking-[0.2em] text-wm-grey hover:text-gold"
        >
          Back to the full roadmap
        </Link>
      </p>
    </div>
  )
}
