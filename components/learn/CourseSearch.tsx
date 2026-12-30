'use client'

// components/learn/CourseSearch.tsx
// Search box for all Project JS lessons. It loads the index once, on first use.

import Link from 'next/link'
import { useMemo, useRef, useState } from 'react'
import type { SearchEntry } from '@/data/learn/project-js/search'

const INDEX_URL = '/learn/project-js/search-index.json'
const MAX_RESULTS = 8

const KIND_LABEL: Record<SearchEntry['k'], string> = {
  lesson: 'Lesson',
  section: 'Section',
  exercise: 'Exercise',
}

function tokenize(query: string): string[] {
  return query.toLowerCase().split(/\s+/).filter((t) => t.length > 0)
}

function score(entry: SearchEntry, tokens: string[]): number {
  const title = entry.t.toLowerCase()
  const context = entry.c.toLowerCase()
  const headings = entry.h.toLowerCase()
  const body = entry.b.toLowerCase()
  let total = 0
  for (const token of tokens) {
    let s = 0
    if (title.includes(token)) s += 10
    if (headings.includes(token)) s += 5
    if (context.includes(token)) s += 2
    if (body.includes(token)) s += 1
    if (s === 0) return 0
    total += s
  }
  return entry.k === 'lesson' ? total + 1 : total
}

function snippet(entry: SearchEntry, tokens: string[]): string {
  const text = entry.b
  const lower = text.toLowerCase()
  for (const token of tokens) {
    const i = lower.indexOf(token)
    if (i >= 0) {
      const start = Math.max(0, i - 45)
      const end = Math.min(text.length, i + 110)
      return `${start > 0 ? '…' : ''}${text.slice(start, end)}${end < text.length ? '…' : ''}`
    }
  }
  return ''
}

function href(entry: SearchEntry): string {
  const base = `/learn/project-js/week-${entry.w}/day-${entry.d}`
  return entry.a ? `${base}#${entry.a}` : base
}

export default function CourseSearch({ compact = false }: { compact?: boolean }): React.JSX.Element {
  const [query, setQuery] = useState('')
  const [index, setIndex] = useState<SearchEntry[] | null>(null)
  const [failed, setFailed] = useState(false)
  const loading = useRef(false)

  const load = (): void => {
    if (loading.current || index) return
    loading.current = true
    fetch(INDEX_URL)
      .then((res) => {
        if (!res.ok) throw new Error('Search index not found')
        return res.json() as Promise<SearchEntry[]>
      })
      .then((data) => setIndex(data))
      .catch(() => {
        setFailed(true)
        loading.current = false
      })
  }

  const tokens = useMemo(() => tokenize(query), [query])

  const results = useMemo(() => {
    if (!index || tokens.length === 0) return []
    return index
      .map((entry) => ({ entry, s: score(entry, tokens) }))
      .filter((r) => r.s > 0)
      .sort((a, b) => b.s - a.s)
      .slice(0, MAX_RESULTS)
  }, [index, tokens])

  const searching = tokens.length > 0

  return (
    <div role="search" className={compact ? '' : 'mb-8'}>
      <label htmlFor={compact ? 'pjs-search-compact' : 'pjs-search'} className="sr-only">
        Search lessons
      </label>
      <div className="relative">
        <input
          id={compact ? 'pjs-search-compact' : 'pjs-search'}
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            load()
          }}
          onFocus={load}
          onKeyDown={(e) => {
            if (e.key === 'Escape') setQuery('')
          }}
          placeholder="Search lessons, e.g. closures, map, fetch"
          autoComplete="off"
          className="w-full border border-wm-border bg-wm-dark px-4 py-3 font-body text-sm text-wm-off placeholder:text-wm-grey focus:border-gold focus:outline-none"
        />
      </div>

      {searching && (
        <div className="mt-3" aria-live="polite">
          {failed && (
            <p className="font-body text-sm text-wm-grey">
              Search is not available now. Use the lesson list.
            </p>
          )}
          {!failed && !index && <p className="font-body text-sm text-wm-grey">Loading search…</p>}
          {!failed && index && results.length === 0 && (
            <p className="font-body text-sm text-wm-grey">
              No results for &ldquo;{query.trim()}&rdquo;. Try one word.
            </p>
          )}
          {results.length > 0 && (
            <ul className="border border-wm-border">
              {results.map(({ entry }) => {
                const text = snippet(entry, tokens)
                return (
                  <li key={`${entry.w}-${entry.d}-${entry.k}-${entry.a}-${entry.t}`} className="border-b border-wm-border last:border-b-0">
                    <Link
                      href={href(entry)}
                      onClick={() => setQuery('')}
                      className="block px-4 py-3 transition-colors hover:bg-wm-dark"
                    >
                      <span className="block font-body text-[10px] uppercase tracking-[0.2em] text-gold">
                        {KIND_LABEL[entry.k]} · Week {entry.w} Day {entry.d}
                      </span>
                      <span className="mt-1 block font-body text-sm text-wm-off">{entry.t}</span>
                      {text && (
                        <span className="mt-1 block font-body text-xs leading-relaxed text-wm-grey">{text}</span>
                      )}
                    </Link>
                  </li>
                )
              })}
            </ul>
          )}
        </div>
      )}
    </div>
  )
}
