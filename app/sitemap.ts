import type { MetadataRoute } from 'next'
import { blogArticles } from '@/data/blogContent'
import { caseStudies } from '@/data/content'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://webmerchants.co.ke'
  const staticPages = ['', '/services', '/work', '/about', '/pricing', '/blog', '/contact']

  return [
    ...staticPages.map((path) => ({
      url: `${baseUrl}${path}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: path === '' ? 1 : 0.8,
    })),
    ...caseStudies.map((cs) => ({
      url: `${baseUrl}/work/${cs.slug}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    ...blogArticles.map((post) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: new Date(post.date),
      changeFrequency: 'monthly' as const,
      priority: 0.75,
    })),
    { url: 'https://webmerchants.co.ke/learn/project-js/week-1/day-1', lastModified: new Date() },
    { url: 'https://webmerchants.co.ke/learn/project-js/week-1/day-2', lastModified: new Date() },
    { url: 'https://webmerchants.co.ke/learn/project-js/week-1/day-2', lastModified: new Date() },
    { url: 'https://webmerchants.co.ke/learn/project-js/week-1/day-4', lastModified: new Date() },
    { url: 'https://webmerchants.co.ke/learn/project-js/week-1/day-5', lastModified: new Date() }, 
    { url: `https://webmerchants.co.ke/learn/project-js/week-2/day-1`, lastModified: new Date() },
  ]
}