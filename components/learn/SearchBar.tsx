'use client'

// components/learn/SearchBar.tsx
// Search bar and full-screen search panel for Project JS.
// Open it with the bar, the "/" key, or Ctrl+K (Cmd+K on Mac).
// Keys inside the panel: Up and Down move, Enter opens, Escape closes.

import { useRouter } from 'next/navigation'
import { useEffect, useMemo, useRef, useState } from 'react'
import type { SearchEntry } from '@/data/learn/project-js/search'

const INDEX_URL = '/learn/project-js/search-index.json'
const MAX_RESULTS = 20

function tokenize(query: string): string[] {
  return query.toLowerCase().split(/\s+/).filter((t) => t.length > 0)
}

function hasWordStart(text: string, token: string): boolean {
  return text.split(/[^a-z0-9]+/).some((word) => word.startsWith(token))
}

function score(entry: SearchEntry, tokens: string[]): number {
  const title = entry.t.toLowerCase()
  const context = entry.c.toLowerCase()
  const headings = entry.h.toLowerCase()
  const body = entry.b.toLowerCase()
  let total = 0
  for (const token of tokens) {
    let s = 0
    if (title.includes(token)) s += hasWordStart(title, token) ? 13 : 10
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

function crumb(entry: SearchEntry): string {
  const lessonTitle = entry.c.split(' · ')[1] ?? ''
  if (entry.k === 'lesson') return `Week ${entry.w} / Day ${entry.d}`
  const tail = entry.k === 'exercise' ? `${lessonTitle} / Exercise` : lessonTitle
  return `Week ${entry.w} / Day ${entry.d} / ${tail}`
}

// Finds the parts of the text that match the search words.
function matchRanges(text: string, tokens: string[]): [number, number][] {
  const lower = text.toLowerCase()
  const found: [number, number][] = []
  for (const token of tokens) {
    let from = 0
    for (;;) {
      const i = lower.indexOf(token, from)
      if (i < 0) break
      found.push([i, i + token.length])
      from = i + token.length
    }
  }
  found.sort((a, b) => a[0] - b[0])
  const merged: [number, number][] = []
  for (const range of found) {
    const last = merged[merged.length - 1]
    if (last && range[0] <= last[1]) last[1] = Math.max(last[1], range[1])
    else merged.push([range[0], range[1]])
  }
  return merged
}

function Highlight({ text, tokens }: { text: string; tokens: string[] }): React.JSX.Element {
  const parts: React.ReactNode[] = []
  let cursor = 0
  for (const [start, end] of matchRanges(text, tokens)) {
    if (start > cursor) parts.push(text.slice(cursor, start))
    parts.push(
      <mark key={start} className="bg-gold/40 text-inherit">
        {text.slice(start, end)}
      </mark>
    )
    cursor = end
  }
  if (cursor < text.length) parts.push(text.slice(cursor))
  return <>{parts}</>
}

function SearchIcon({ className }: { className?: string }): React.JSX.Element {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
    </svg>
  )
}

function isTyping(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false
  return target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable
}

export default function SearchBar(): React.JSX.Element {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [index, setIndex] = useState<SearchEntry[] | null>(null)
  const [failed, setFailed] = useState(false)
  const [active, setActive] = useState(0)
  const loading = useRef(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)

  // Global keys: "/" and Ctrl+K or Cmd+K open the panel.
  useEffect(() => {
    const onKey = (e: KeyboardEvent): void => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOpen(true)
        return
      }
      if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey && !isTyping(e.target)) {
        e.preventDefault()
        setOpen(true)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // Load the index once, the first time the panel opens.
  useEffect(() => {
    if (!open || index || loading.current) return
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
  }, [open, index])

  // Lock page scroll and focus the input while the panel is open.
  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    inputRef.current?.focus()
    return () => {
      document.body.style.overflow = previous
    }
  }, [open])

  const close = (): void => {
    setOpen(false)
    setQuery('')
    setActive(0)
    buttonRef.current?.focus()
  }

  const tokens = useMemo(() => tokenize(query), [query])

  const results = useMemo(() => {
    if (!index || tokens.length === 0) return []
    return index
      .map((entry) => ({ entry, s: score(entry, tokens) }))
      .filter((r) => r.s > 0)
      .sort((a, b) => b.s - a.s)
      .slice(0, MAX_RESULTS)
      .map((r) => r.entry)
  }, [index, tokens])

  useEffect(() => {
    document.getElementById(`pjs-opt-${active}`)?.scrollIntoView({ block: 'nearest' })
  }, [active])

  const go = (entry: SearchEntry): void => {
    router.push(href(entry))
    close()
  }

  const onInputKey = (e: React.KeyboardEvent<HTMLInputElement>): void => {
    if (e.key === 'Escape') {
      e.preventDefault()
      close()
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (results.length > 0) setActive((i) => (i + 1) % results.length)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (results.length > 0) setActive((i) => (i - 1 + results.length) % results.length)
    } else if (e.key === 'Enter') {
      const entry = results[active]
      if (entry) {
        e.preventDefault()
        go(entry)
      }
    }
  }

  const searching = tokens.length > 0

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        className="flex w-full items-center gap-3 border border-wm-border bg-wm-dark px-4 py-3 text-left transition-colors hover:border-gold"
      >
        <SearchIcon className="h-4 w-4 shrink-0 text-gold" />
        <span className="flex-1 font-body text-sm text-wm-grey">Search lessons</span>
        <kbd className="hidden border border-wm-border px-2 py-0.5 font-body text-xs text-wm-grey sm:inline">/</kbd>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-start justify-center bg-black/70 px-4 pt-[10vh] backdrop-blur-sm"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) close()
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Search lessons"
            className="w-full max-w-2xl overflow-hidden border border-wm-border bg-wm-mid shadow-2xl"
          >
            <div className="flex items-center gap-3 px-4 py-4">
              <SearchIcon className="h-5 w-5 shrink-0 text-wm-grey" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value)
                  setActive(0)
                }}
                onKeyDown={onInputKey}
                placeholder="Search lessons, e.g. closures, map, fetch"
                autoComplete="off"
                spellCheck={false}
                role="combobox"
                aria-expanded={results.length > 0}
                aria-controls="pjs-results"
                aria-activedescendant={results.length > 0 ? `pjs-opt-${active}` : undefined}
                className="min-w-0 flex-1 bg-transparent font-body text-lg text-wm-off placeholder:text-wm-grey focus:outline-none"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => {
                    setQuery('')
                    inputRef.current?.focus()
                  }}
                  aria-label="Clear search"
                  className="px-2 text-xl leading-none text-wm-off hover:text-gold"
                >
                  ✕
                </button>
              ) : (
                <kbd className="border border-wm-border px-2 py-0.5 font-body text-xs text-wm-grey">Esc</kbd>
              )}
            </div>

            <div className="border-t border-wm-border" aria-live="polite">
              {!searching && (
                <p className="px-5 py-6 font-body text-sm text-wm-grey">
                  Type a word to search all lessons. Use the arrow keys and Enter to open a result.
                </p>
              )}
              {searching && failed && (
                <p className="px-5 py-6 font-body text-sm text-wm-grey">Search is not available now. Use the lesson list.</p>
              )}
              {searching && !failed && !index && (
                <p className="px-5 py-6 font-body text-sm text-wm-grey">Loading search…</p>
              )}
              {searching && !failed && index && results.length === 0 && (
                <p className="px-5 py-6 font-body text-sm text-wm-grey">
                  No results for &ldquo;{query.trim()}&rdquo;. Try one word.
                </p>
              )}
              {results.length > 0 && (
                <ul id="pjs-results" role="listbox" className="max-h-[60vh] overflow-y-auto">
                  {results.map((entry, i) => {
                    const text = snippet(entry, tokens)
                    const isActive = i === active
                    return (
                      <li
                        key={`${entry.w}-${entry.d}-${entry.k}-${entry.a}-${entry.t}`}
                        id={`pjs-opt-${i}`}
                        role="option"
                        aria-selected={isActive}
                        onMouseEnter={() => setActive(i)}
                        onClick={() => go(entry)}
                        className={`cursor-pointer border-l-2 px-5 py-3 ${
                          isActive ? 'border-gold bg-wm-dark' : 'border-transparent'
                        }`}
                      >
                        <span className="block font-body text-xs text-wm-grey">{crumb(entry)}</span>
                        <span className="mt-0.5 block font-body text-lg text-gold">
                          <Highlight text={entry.t} tokens={tokens} />
                        </span>
                        {text && (
                          <span className="mt-1 block font-body text-xs leading-relaxed text-wm-grey">
                            <Highlight text={text} tokens={tokens} />
                          </span>
                        )}
                      </li>
                    )
                  })}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}