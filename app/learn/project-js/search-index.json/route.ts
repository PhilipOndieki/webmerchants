import { buildSearchIndex } from '@/data/learn/project-js/search'

// Built once at build time and served as a static file.
export const dynamic = 'force-static'

export function GET(): Response {
  return Response.json(buildSearchIndex())
}
