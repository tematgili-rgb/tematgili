export const dynamic = 'force-dynamic'
import type { MetadataRoute } from 'next'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.tematgili.com'

const STATIC_PATHS = [
  '/',
  '/products',
  '/packages',
  '/gallery',
  '/contact',
  '/faq',
  '/birthday-branded-packages',
  '/employee-gifts',
  '/branded-chocolate',
  '/teacher-day',
  '/privacy',
  '/terms',
  '/accessibility',
] as const

async function safeFetch<T>(loader: () => Promise<T[]>): Promise<T[]> {
  try {
    const res = await loader()
    return Array.isArray(res) ? res : []
  } catch (err) {
    console.warn('[sitemap] dynamic load failed', err)
    return []
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date()

  const staticEntries: MetadataRoute.Sitemap = STATIC_PATHS.map((p) => ({
    url: p === '/' ? SITE_URL : `${SITE_URL}${p}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: p === '/' ? 1 : 0.7,
  }))

  let dynamicEntries: MetadataRoute.Sitemap = []
  try {
    const db = await import('@/lib/db')
    const [products, packages] = await Promise.all([
      safeFetch(() => db.getActiveProducts()),
      safeFetch(() => db.getActivePackages()),
    ])

    dynamicEntries = [
      ...products.map((p: any) => ({
        url: `${SITE_URL}/products/${encodeURIComponent(p.slug || p.id)}`,
        lastModified: now,
        changeFrequency: 'weekly' as const,
        priority: 0.8,
      })),
      ...packages.map((p: any) => ({
        url: `${SITE_URL}/packages/${encodeURIComponent(p.slug || p.id)}`,
        lastModified: now,
        changeFrequency: 'weekly' as const,
        priority: 0.8,
      })),
    ]
  } catch (err) {
    console.warn('[sitemap] dynamic section skipped', err)
  }

  return Array.from(new Map([...staticEntries, ...dynamicEntries].map((e) => [e.url, e])).values())
}
