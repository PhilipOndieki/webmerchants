import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import CourseRoadmap from '@/components/learn/CourseRoadmap'
import SearchBar from '@/components/learn/SearchBar'
import { buildRoadmap } from '@/data/learn/project-js/roadmap'

const SITE = 'https://webmerchants.co.ke'
const URL = `${SITE}/learn/project-js`

export const metadata: Metadata = {
  title: { absolute: 'Project JS: Free 12-Week JavaScript Course | Webmerchants' },
  description:
    'Project JS is a free 12-week JavaScript course. One lesson a day. Write your own code, get a review, and learn to solve problems on your own.',
  alternates: { canonical: URL },
  openGraph: {
    title: 'Project JS: Free 12-Week JavaScript Course',
    description: 'One lesson a day. Write your own code and get a review.',
    url: URL,
    type: 'website',
  },
}

export default function ProjectJsRoadmapPage(): React.JSX.Element {
  const weeks = buildRoadmap()

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: 'Project JS',
    description: 'A free 12-week JavaScript course for learners worldwide.',
    url: URL,
    isAccessibleForFree: true,
    inLanguage: 'en',
    provider: { '@type': 'Organization', name: 'Webmerchants', url: SITE },
  }

  return (
    <>
      <Navbar />
      <main className="bg-wm-black pb-24 pt-32 lg:pb-36">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <div className="mx-auto max-w-4xl px-6 lg:px-12">
          <div className="sticky top-[72px] z-30 -mx-6 mb-10 bg-wm-black/95 px-6 py-3 backdrop-blur lg:-mx-12 lg:px-12">
            <SearchBar />
          </div>
          <p className="mb-3 font-body text-[10px] uppercase tracking-[0.3em] text-gold">Free course</p>
          <h1 className="font-display text-5xl text-wm-off lg:text-7xl">Project JS</h1>
          <p className="mt-6 max-w-2xl font-body text-base leading-relaxed text-wm-off/90">
            A free 12-week JavaScript course. One lesson a day, five days a week. Type every
            example. Write your own solutions. Use AI as a buddy, not as a boss.
          </p>
          <div className="mt-12">
            <CourseRoadmap weeks={weeks} />
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}