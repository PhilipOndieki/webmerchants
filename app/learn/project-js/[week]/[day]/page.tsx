import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import BlockRenderer from '@/components/learn/BlockRenderer'
import ExerciseCard from '@/components/learn/ExerciseCard'
import InlineText from '@/components/learn/InlineText'
import LessonSidebar, { type SidebarItem } from '@/components/learn/LessonSidebar'
import CourseNav from '@/components/learn/CourseNav'
import SearchBar from '@/components/learn/SearchBar'
import LessonFooter from '@/components/learn/LessonFooter'
import { lessons } from '@/data/learn/project-js'
import { buildRoadmap } from '@/data/learn/project-js/roadmap'
import type { LessonDay } from '@/types/learn'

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

export default function LessonPage({ params }: { params: PageParams }): React.JSX.Element {
  const lesson = findLesson(params)
  if (!lesson) notFound()

  const roadmap = buildRoadmap()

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
          <div className="sticky top-[72px] z-30 -mx-6 mb-8 bg-wm-black/95 px-6 py-3 backdrop-blur lg:-mx-12 lg:px-12">
            <div className="max-w-3xl lg:ml-[288px]">
              <SearchBar />
            </div>
          </div>
          <nav aria-label="Breadcrumb" className="mb-8 font-body text-xs text-wm-grey">
            <Link href="/learn/project-js" className="hover:text-gold">Project JS</Link>
            <span className="mx-2">/</span>
            <span>Week {lesson.week}</span>
            <span className="mx-2">/</span>
            <span className="text-gold">Week {lesson.week} Day {lesson.day}</span>
          </nav>

          <div className="grid gap-12 lg:grid-cols-[240px_1fr]">
            <aside className="hidden lg:block">
              <div className="sticky top-40 max-h-[calc(100vh-11rem)] space-y-10 overflow-y-auto pr-2">
                <CourseNav weeks={roadmap} currentWeek={lesson.week} currentDay={lesson.day} />
                <LessonSidebar items={sidebar} />
              </div>
            </aside>

            <article className="min-w-0 max-w-3xl">
              <details className="mb-10 border border-wm-border lg:hidden">
                <summary className="cursor-pointer px-5 py-4 font-body text-xs uppercase tracking-[0.2em] text-gold">
                  All lessons · Week {lesson.week} Day {lesson.day}
                </summary>
                <div className="border-t border-wm-border px-5 py-5">
                    <CourseNav weeks={roadmap} currentWeek={lesson.week} currentDay={lesson.day} />
                </div>
              </details>

              <header id="overview" className="scroll-mt-40">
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
                <section key={section.id} id={section.id} className="mt-20 scroll-mt-40 border-t border-wm-border pt-12">
                  <p className="mb-2 font-body text-[10px] uppercase tracking-[0.3em] text-gold">
                    {section.part} · {section.minutes} min
                  </p>
                  <h2 className="font-display text-3xl text-wm-off lg:text-4xl">{section.title}</h2>
                  {section.blocks.map((b, i) => (
                    <BlockRenderer key={i} block={b} />
                  ))}
                </section>
              ))}

              <section id="practice" className="mt-20 scroll-mt-40 border-t border-wm-border pt-12">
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

              <section id="takeaways" className="mt-20 scroll-mt-40 border-t border-wm-border pt-12">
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

              <LessonFooter week={lesson.week} day={lesson.day} prev={lesson.prev} next={lesson.next} />
            </article>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}