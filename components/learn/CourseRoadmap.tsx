'use client'

// components/learn/CourseRoadmap.tsx
// The full course map: progress bar, Continue button and one block per week.

import Link from 'next/link'
import { useEffect, useMemo, useRef, useState } from 'react'
import type { RoadmapWeek } from '@/data/learn/project-js/roadmap'
import { lessonId, useProgress } from './useProgress'

function lessonPath(week: number, day: number): string {
  return `/learn/project-js/week-${week}/day-${day}`
}

function Tick({ filled }: { filled: boolean }): React.JSX.Element {
  return (
    <span
      aria-hidden="true"
      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
        filled ? 'border-gold bg-gold text-wm-black' : 'border-wm-border text-transparent'
      }`}
    >
      <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M2.5 6.5l2.5 2.5 4.5-5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  )
}

interface FlatLesson {
  id: string
  week: number
  day: number
  title: string
}

export default function CourseRoadmap({ weeks }: { weeks: RoadmapWeek[] }): React.JSX.Element {
  const { done, last, ready } = useProgress()

  const available = useMemo<FlatLesson[]>(
    () =>
      weeks.flatMap((w) =>
        w.days
          .filter((d) => d.available)
          .map((d) => ({ id: lessonId(w.week, d.day), week: w.week, day: d.day, title: d.title }))
      ),
    [weeks]
  )

  const doneCount = available.filter((l) => done.has(l.id)).length
  const totalDays = weeks.reduce((sum, w) => sum + w.days.length, 0)
  const hasProgress = ready && (done.size > 0 || last !== null)

  // The target is the last lesson that the learner opened, if it is not done.
  // Otherwise it is the next lesson that is not done after it.
  const target = useMemo<FlatLesson | null>(() => {
    if (!ready) return null
    const index = last ? available.findIndex((l) => l.id === last) : -1
    const ordered = index >= 0 ? [...available.slice(index), ...available.slice(0, index)] : available
    return ordered.find((l) => !done.has(l.id)) ?? null
  }, [ready, last, available, done])

  const [open, setOpen] = useState<Set<number>>(new Set([1]))
  const initialised = useRef(false)

  useEffect(() => {
    if (!ready || initialised.current) return
    initialised.current = true
    if (target) setOpen(new Set([target.week]))
  }, [ready, target])

  const toggleWeek = (week: number): void => {
    setOpen((current) => {
      const next = new Set(current)
      if (next.has(week)) next.delete(week)
      else next.add(week)
      return next
    })
  }

  const first = available[0]
  const startTarget = hasProgress ? target : first ?? null
  const percent = totalDays === 0 ? 0 : Math.round((doneCount / totalDays) * 100)

  return (
    <div>
      <div className="border border-wm-border bg-wm-dark p-6 lg:p-8">
        <p className="font-body text-[10px] uppercase tracking-[0.3em] text-gold">Your progress</p>
        <p className="mt-3 font-display text-3xl text-wm-off">
          {ready ? doneCount : 0} of {available.length} lessons done
        </p>
        <p className="mt-1 font-body text-sm text-wm-grey">
          {available.length} of {totalDays} lessons are published. More come every day.
        </p>
        <div
          className="mt-5 h-1.5 w-full bg-wm-border"
          role="progressbar"
          aria-valuenow={percent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Course progress"
        >
          <div className="h-full bg-gold transition-all" style={{ width: `${ready ? percent : 0}%` }} />
        </div>

        <div className="mt-6">
          {startTarget ? (
            <Link
              href={lessonPath(startTarget.week, startTarget.day)}
              className="inline-block bg-gold px-8 py-4 font-body text-xs font-semibold uppercase tracking-[0.2em] text-wm-black transition-colors hover:bg-gold-light"
            >
              {hasProgress ? 'Continue' : 'Start'}: Week {startTarget.week} Day {startTarget.day}
            </Link>
          ) : (
            <p className="font-body text-sm text-gold">
              You finished every published lesson. New lessons arrive soon.
            </p>
          )}
          {startTarget && (
            <p className="mt-3 font-body text-sm text-wm-grey">{startTarget.title}</p>
          )}
        </div>
      </div>

      <ol className="mt-10 space-y-4">
        {weeks.map((w) => {
          const published = w.days.filter((d) => d.available)
          const weekDone = published.filter((d) => done.has(lessonId(w.week, d.day))).length
          const isOpen = open.has(w.week)
          const panelId = `week-panel-${w.week}`
          return (
            <li key={w.week} className="border border-wm-border">
              <button
                type="button"
                onClick={() => toggleWeek(w.week)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition-colors hover:bg-wm-dark lg:px-8"
              >
                <span>
                  <span className="block font-body text-[10px] uppercase tracking-[0.3em] text-gold">
                    Week {w.week}
                  </span>
                  <span className="mt-1 block font-display text-2xl text-wm-off">
                    {w.title ?? 'Coming soon'}
                  </span>
                </span>
                <span className="flex items-center gap-4">
                  <span className="font-body text-xs text-wm-grey">
                    {published.length === 0
                      ? 'Not published'
                      : `${ready ? weekDone : 0}/${published.length} done`}
                  </span>
                  <span aria-hidden="true" className={`text-gold transition-transform ${isOpen ? 'rotate-180' : ''}`}>
                    ▾
                  </span>
                </span>
              </button>

              {isOpen && (
                <ul id={panelId} className="border-t border-wm-border">
                  {w.days.map((d) => {
                    const id = lessonId(w.week, d.day)
                    const isDone = ready && done.has(id)
                    const isTarget = target?.id === id && hasProgress
                    if (!d.available) {
                      return (
                        <li
                          key={d.day}
                          className="flex items-center gap-4 border-b border-wm-border px-5 py-4 last:border-b-0 lg:px-8"
                        >
                          <Tick filled={false} />
                          <span className="font-body text-sm text-wm-grey/60">
                            Day {d.day} · Coming soon
                          </span>
                        </li>
                      )
                    }
                    return (
                      <li key={d.day} className="border-b border-wm-border last:border-b-0">
                        <Link
                          href={lessonPath(w.week, d.day)}
                          className="flex items-center gap-4 px-5 py-4 transition-colors hover:bg-wm-dark lg:px-8"
                        >
                          <Tick filled={isDone} />
                          <span className="flex-1">
                            <span className="block font-body text-sm text-wm-off">
                              Day {d.day} · {d.title}
                            </span>
                            <span className="block font-body text-xs text-wm-grey">{d.minutes} min</span>
                          </span>
                          {isTarget && (
                            <span className="font-body text-[10px] uppercase tracking-[0.2em] text-gold">
                              Next up
                            </span>
                          )}
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              )}
            </li>
          )
        })}
      </ol>
    </div>
  )
}
