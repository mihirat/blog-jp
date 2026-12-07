import type { APIRoute } from 'astro'
import projectsMarkdown from '../content/spec/projects.md?raw'

export const GET: APIRoute = () =>
  new Response(projectsMarkdown, {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  })
