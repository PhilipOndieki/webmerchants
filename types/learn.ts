// types/learn.ts
// Shared types for all Project JS lessons.
// Every lesson is built from small content blocks.
// The page renders each block type in one place, so all days look the same.

export type CalloutVariant = 'rule' | 'definition' | 'note' | 'tip' | 'warning'

export type CodeLanguage = 'javascript' | 'html' | 'text'

export interface CardItem {
  title: string
  text: string
  code?: string
  result?: string
}

export type ContentBlock =
  | { type: 'heading'; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'list'; ordered: boolean; items: string[] }
  | { type: 'code'; language: CodeLanguage; code: string; output?: string; caption?: string }
  | { type: 'table'; headers: string[]; rows: string[][] }
  | { type: 'callout'; variant: CalloutVariant; title?: string; text: string }
  | { type: 'cards'; items: CardItem[] }
  | { type: 'variable-box'; name: string; value: string; caption: string }

export type ExerciseType = 'predict-output' | 'identify' | 'fix-bug' | 'write-code'

export interface Exercise {
  id: string
  number: number
  title: string
  type: ExerciseType
  prompt: ContentBlock[]
  hints: string[]
  solution: ContentBlock[]
}

export interface LessonSection {
  id: string
  part: string
  title: string
  minutes: number
  blocks: ContentBlock[]
}

export interface Practice {
  part: string
  title: string
  minutes: number
  intro: ContentBlock[]
  exercises: Exercise[]
}

export interface Resource {
  label: string
  url: string
  description: string
}

export interface DayLink {
  week: number
  day: number
}

export interface LessonDay {
  course: 'project-js'
  week: number
  day: number
  lessonNumber: number
  title: string
  seoTitle: string
  description: string
  estimatedMinutes: number
  intro: ContentBlock[]
  objectives: string[]
  sections: LessonSection[]
  practice: Practice
  keyTakeaways: string[]
  toolsNote: string
  resources: Resource[]
  prev: DayLink | null
  next: DayLink | null
}