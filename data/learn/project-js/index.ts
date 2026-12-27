// Registry for all Project JS lessons.
// To add a new day: create the day file, import it here, and add it to the array.

import type { LessonDay } from '@/types/learn'
import { week1Day1 } from './week-1/day-1'
import { week1Day2 } from './week-1/day-2'
import { week1Day3 } from './week-1/day-3'
import { week1Day4 } from './week-1/day-4'
import { week1Day5 } from './week-1/day-5'  
import { week2Day1 } from './week-2/day-1'
import { week2Day2 } from './week-2/day-2'
import { week2Day3 } from './week-2/day-3'
import { week2Day4 } from './week-2/day-4'
import { week2Day5 } from './week-2/day-5'

export const COURSE_SLUG = 'project-js'
export const TOTAL_WEEKS = 12
export const DAYS_PER_WEEK = 5

export const lessons: LessonDay[] = [week1Day1, week1Day2, week1Day3, week1Day4, week1Day5, week2Day1, week2Day2, week2Day3, week2Day4, week2Day5]

export function getLesson(week: number, day: number): LessonDay | undefined {
  return lessons.find((l) => l.week === week && l.day === day)  
}

export function getLessonParams(): { week: string; day: string }[] {
  return lessons.map((l) => ({ week: String(l.week), day: String(l.day) }))
}