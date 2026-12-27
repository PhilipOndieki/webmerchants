'use client'

// components/learn/useProgress.ts
// Saves the learner's progress in the browser (localStorage). No login needed.
// Progress stays on one browser and one device.

import { useCallback, useEffect, useState } from 'react'

const KEY = 'projectjs:progress:v1'
const EVENT = 'projectjs:progress'

interface Stored {
  done: string[]
  last: string | null
}

const EMPTY: Stored = { done: [], last: null }

export function lessonId(week: number, day: number): string {
  return `${week}-${day}`
}

function read(): Stored {
  try {
    const raw = window.localStorage.getItem(KEY)
    if (!raw) return EMPTY
    const parsed = JSON.parse(raw) as Partial<Stored>
    const done = Array.isArray(parsed.done)
      ? parsed.done.filter((v): v is string => typeof v === 'string')
      : []
    const last = typeof parsed.last === 'string' ? parsed.last : null
    return { done, last }
  } catch {
    return EMPTY
  }
}

function write(next: Stored): void {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next))
  } catch {
    // Storage can be blocked. The page still works without it.
  }
  window.dispatchEvent(new Event(EVENT))
}

export interface Progress {
  done: Set<string>
  last: string | null
  ready: boolean
  toggleDone: (id: string) => void
  setLast: (id: string) => void
}

export function useProgress(): Progress {
  const [state, setState] = useState<Stored>(EMPTY)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const sync = (): void => setState(read())
    sync()
    setReady(true)
    window.addEventListener('storage', sync)
    window.addEventListener(EVENT, sync)
    return () => {
      window.removeEventListener('storage', sync)
      window.removeEventListener(EVENT, sync)
    }
  }, [])

  const toggleDone = useCallback((id: string): void => {
    const current = read()
    const done = current.done.includes(id)
      ? current.done.filter((d) => d !== id)
      : [...current.done, id]
    write({ ...current, done })
  }, [])

  const setLast = useCallback((id: string): void => {
    const current = read()
    if (current.last === id) return
    write({ ...current, last: id })
  }, [])

  return { done: new Set(state.done), last: state.last, ready, toggleDone, setLast }
}
