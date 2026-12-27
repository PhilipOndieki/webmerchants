// data/learn/project-js/roadmap.ts
// Builds the week and day list from the lessons array.
// You only edit WEEK_TITLES. New days appear by themselves when you register them in index.ts.

import { lessons } from './index'

export interface RoadmapDay {
  day: number
  title: string
  minutes: number
  available: boolean
}

export interface RoadmapWeek {
  week: number
  title: string | null
  days: RoadmapDay[]
}

export const ROADMAP_WEEKS = 12
export const ROADMAP_DAYS_PER_WEEK = 5

// Add a name here when you start a new week.
const WEEK_TITLES: Record<number, string> = {
  1: 'JavaScript Foundations',
  2: 'Intermediate JavaScript',
  3: 'Browser JavaScript',
  4: 'Node.js and Express',
}

export function buildRoadmap(): RoadmapWeek[] {
  const weeks: RoadmapWeek[] = []
  for (let week = 1; week <= ROADMAP_WEEKS; week++) {
    const inWeek = lessons.filter((l) => l.week === week)
    const maxDay = Math.max(ROADMAP_DAYS_PER_WEEK, ...inWeek.map((l) => l.day))
    const days: RoadmapDay[] = []
    for (let day = 1; day <= maxDay; day++) {
      const lesson = inWeek.find((l) => l.day === day)
      days.push(
        lesson
          ? { day, title: lesson.title, minutes: lesson.estimatedMinutes, available: true }
          : { day, title: 'Coming soon', minutes: 0, available: false }
      )
    }
    weeks.push({ week, title: WEEK_TITLES[week] ?? null, days })
  }
  return weeks
}
