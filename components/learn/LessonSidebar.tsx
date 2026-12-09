'use client'

import { useEffect, useState } from 'react'

export interface SidebarItem {
  id: string
  label: string
}

export default function LessonSidebar({ items }: { items: SidebarItem[] }): React.JSX.Element {
  const [active, setActive] = useState<string>(items[0]?.id ?? '')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      { rootMargin: '-20% 0px -70% 0px' }
    )
    for (const item of items) {
      const el = document.getElementById(item.id)
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
  }, [items])

  return (
    <nav aria-label="Lesson contents" className="sticky top-28 hidden lg:block">
      <p className="mb-4 font-body text-[10px] uppercase tracking-[0.25em] text-wm-grey">In this lesson</p>
      <ul className="space-y-1 border-l border-wm-border">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className={`-ml-px block border-l py-1.5 pl-4 font-body text-sm transition-colors ${
                active === item.id
                  ? 'border-gold text-gold'
                  : 'border-transparent text-wm-grey hover:text-wm-off'
              }`}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
