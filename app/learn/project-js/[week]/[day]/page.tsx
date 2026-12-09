import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import BlockRenderer from '@/components/learn/BlockRenderer'
import ExerciseCard from '@/components/learn/ExerciseCard'
import InlineText from '@/components/learn/InlineText'
import LessonSidebar, { type SidebarItem } from '@/components/learn/LessonSidebar'
import { lessons } from '@/data/learn/project-js'
import type { DayLink, LessonDay } from '@/types/learn'

export const dynamicParams = false

interface PageParams {
  week: string
  day: string
}

const SITE = 'https://webmerchants.co.ke'

function lessonPath(week: number, day: number): string {
  return `/learn/project-js/week-${week}/day-${day}`
}

function findLesson(params: PageParams): LessonDay | undefined {
  const w = /^week-(\d+)$/.exec(params.week)
  const d = /^day-(\d+)$/.exec(params.day)
  if (!w?.[1] || !d?.[1]) return undefined
  const week = Number(w[1])
  const day = Number(d[1])
  return lessons.find((l) => l.week === week && l.day === day)
}

export function generateStaticParams(): PageParams[] {
  return lessons.map((l) => ({ week: `week-${l.week}`, day: `day-${l.day}` }))
}

export function generateMetadata({ params }: { params: PageParams }): Metadata {
  const lesson = findLesson(params)
  if (!lesson) return {}
  const url = `${SITE}${lessonPath(lesson.week, lesson.day)}`
  return {
    title: { absolute: lesson.seoTitle },
    description: lesson.description,
    alternates: { canonical: url },
    openGraph: { title: lesson.seoTitle, description: lesson.description, url, type: 'article' },
  }
}

function NavLink({ link, label }: { link: DayLink | null; label: string }): React.JSX.Element {
  if (!link) return <span />
  return (
    <Link
      href={lessonPath(link.week, link.day)}
      className="border border-wm-border px-6 py-4 font-body text-xs uppercase tracking-[0.2em] text-gold transition-colors hover:border-gold"
    >
      {label}: Week {link.week} Day {link.day}
    </Link>
  )
}

export default function LessonPage({ params }: { params: PageParams }): React.JSX.Element {
  const lesson = findLesson(params)
  if (!lesson) notFound()

  const sidebar: SidebarItem[] = [
    { id: 'overview', label: 'Overview' },
    ...lesson.sections.map((s) => ({ id: s.id, label: `${s.part}: ${s.title}` })),
    { id: 'practice', label: `${lesson.practice.part}: ${lesson.practice.title}` },
    { id: 'takeaways', label: 'Key takeaways' },
  ]

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LearningResource',
    name: lesson.seoTitle,
    description: lesson.description,
    url: `${SITE}${lessonPath(lesson.week, lesson.day)}`,
    isAccessibleForFree: true,
    inLanguage: 'en',
    learningResourceType: 'Lesson',
    timeRequired: `PT${lesson.estimatedMinutes}M`,
    isPartOf: { '@type': 'Course', name: 'Project JS', provider: { '@type': 'Organization', name: 'Webmerchants' } },
  }

  return (
    <>
      <Navbar />
      <main className="bg-wm-black pb-24 pt-32 lg:pb-36">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <nav aria-label="Breadcrumb" className="mb-8 font-body text-xs text-wm-grey">
            <Link href="/learn" className="hover:text-gold">Learn</Link>
            <span className="mx-2">/</span>
            <span>Project JS</span>
            <span className="mx-2">/</span>
            <span className="text-gold">Week {lesson.week} Day {lesson.day}</span>
          </nav>

          <div className="grid gap-12 lg:grid-cols-[240px_1fr]">
            <LessonSidebar items={sidebar} />

            <article className="max-w-3xl">
              <header id="overview" className="scroll-mt-28">
                <p className="mb-3 font-body text-[10px] uppercase tracking-[0.3em] text-gold">
                  Project JS · Week {lesson.week} · Day {lesson.day} · {lesson.estimatedMinutes} min
                </p>
                <h1 className="font-display text-4xl text-wm-off lg:text-6xl">{lesson.title}</h1>
                <div className="mt-6">
                  {lesson.intro.map((b, i) => (
                    <BlockRenderer key={i} block={b} />
                  ))}
                </div>

                <h2 className="mb-3 mt-10 font-display text-2xl text-gold-light">By the end of today you can</h2>
                <ul className="space-y-2 pl-6 font-body text-base text-wm-off/90 marker:text-gold list-disc">
                  {lesson.objectives.map((o) => (
                    <li key={o}><InlineText text={o} /></li>
                  ))}
                </ul>
              </header>

              {lesson.sections.map((section) => (
                <section key={section.id} id={section.id} className="mt-20 scroll-mt-28 border-t border-wm-border pt-12">
                  <p className="mb-2 font-body text-[10px] uppercase tracking-[0.3em] text-gold">
                    {section.part} · {section.minutes} min
                  </p>
                  <h2 className="font-display text-3xl text-wm-off lg:text-4xl">{section.title}</h2>
                  {section.blocks.map((b, i) => (
                    <BlockRenderer key={i} block={b} />
                  ))}
                </section>
              ))}

              <section id="practice" className="mt-20 scroll-mt-28 border-t border-wm-border pt-12">
                <p className="mb-2 font-body text-[10px] uppercase tracking-[0.3em] text-gold">
                  {lesson.practice.part} · {lesson.practice.minutes} min
                </p>
                <h2 className="font-display text-3xl text-wm-off lg:text-4xl">{lesson.practice.title}</h2>
                {lesson.practice.intro.map((b, i) => (
                  <BlockRenderer key={i} block={b} />
                ))}
                {lesson.practice.exercises.map((ex) => (
                  <ExerciseCard key={ex.id} exercise={ex} />
                ))}
              </section>

              <section id="takeaways" className="mt-20 scroll-mt-28 border-t border-wm-border pt-12">
                <h2 className="font-display text-3xl text-wm-off lg:text-4xl">Key takeaways</h2>
                <ul className="mt-6 space-y-3 pl-6 font-body text-base text-wm-off/90 marker:text-gold list-disc">
                  {lesson.keyTakeaways.map((t) => (
                    <li key={t}><InlineText text={t} /></li>
                  ))}
                </ul>
                <p className="mt-8 font-body text-sm leading-relaxed text-wm-grey">
                  <InlineText text={lesson.toolsNote} />
                </p>
                <ul className="mt-8 space-y-3">
                  {lesson.resources.map((r) => (
                    <li key={r.url}>
                      <a
                        href={r.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-body text-sm text-gold hover:text-gold-light"
                      >
                        {r.label}
                      </a>
                      <span className="ml-2 font-body text-sm text-wm-grey">{r.description}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <div className="mt-16 flex items-center justify-between gap-4">
                <NavLink link={lesson.prev} label="Previous" />
                <NavLink link={lesson.next} label="Next" />
              </div>
            </article>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
