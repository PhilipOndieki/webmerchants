'use client'

// components/learn/CourseNav.tsx
// Compact week and day list for the lesson page. The current week is open.

import Link from 'next/link'
import { useState } from 'react'
import type { RoadmapWeek } from '@/data/learn/project-js/roadmap'
import { lessonId, useProgress } from './useProgress'

function lessonPath(week: number, day: number): string {
  return `/learn/project-js/week-${week}/day-${day}`
}

interface Props {
  weeks: RoadmapWeek[]
  currentWeek: number
  currentDay: number
}

export default function CourseNav({ weeks, currentWeek, currentDay }: Props): React.JSX.Element {
  const { done, ready } = useProgress()
  const [open, setOpen] = useState<Set<number>>(new Set([currentWeek]))

  const published = weeks.filter((w) => w.days.some((d) => d.available))

  const toggle = (week: number): void => {
    setOpen((current) => {
      const next = new Set(current)
      if (next.has(week)) next.delete(week)
      else next.add(week)
      return next
    })
  }

  return (
    <nav aria-label="All lessons">
      <p className="mb-4 font-body text-[10px] uppercase tracking-[0.25em] text-wm-grey">All lessons</p>
      <ul className="space-y-1">
        {published.map((w) => {
          const isOpen = open.has(w.week)
          return (
            <li key={w.week}>
              <button
                type="button"
                onClick={() => toggle(w.week)}
                aria-expanded={isOpen}
                className={`flex w-full items-center justify-between py-1.5 text-left font-body text-sm transition-colors ${
                  w.week === currentWeek ? 'text-gold' : 'text-wm-off hover:text-gold'
                }`}
              >
                <span>
                  Week {w.week}
                  {w.title ? ` · ${w.title}` : ''}
                </span>
                <span aria-hidden="true" className={`text-xs transition-transform ${isOpen ? 'rotate-180' : ''}`}>
                  ▾
                </span>
              </button>
              {isOpen && (
                <ul className="mb-2 ml-1 border-l border-wm-border">
                  {w.days
                    .filter((d) => d.available)
                    .map((d) => {
                      const current = w.week === currentWeek && d.day === currentDay
                      const isDone = ready && done.has(lessonId(w.week, d.day))
                      return (
                        <li key={d.day}>
                          <Link
                            href={lessonPath(w.week, d.day)}
                            aria-current={current ? 'page' : undefined}
                            className={`-ml-px flex items-center gap-2 border-l py-1.5 pl-3 font-body text-sm transition-colors ${
                              current
                                ? 'border-gold text-gold'
                                : 'border-transparent text-wm-grey hover:text-wm-off'
                            }`}
                          >
                            <span
                              aria-hidden="true"
                              className={`inline-block h-2 w-2 shrink-0 rounded-full ${
                                isDone ? 'bg-gold' : 'border border-wm-border'
                              }`}
                            />
                            <span>
                              Day {d.day}
                              <span className="sr-only">{isDone ? ' (done)' : ''}</span>
                            </span>
                          </Link>
                        </li>
                      )
                    })}
                </ul>
              )}
            </li>
          )
        })}
      </ul>
      <Link
        href="/learn/project-js"
        className="mt-4 inline-block font-body text-xs uppercase tracking-[0.2em] text-gold hover:text-gold-light"
      >
        Full roadmap
      </Link>
    </nav>
  )
}
