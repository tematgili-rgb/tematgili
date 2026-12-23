import type { Metadata } from 'next'
import GalleryClient, { GalleryItem } from '@/components/gallery/GalleryClient'
import { staticImagesFor } from '@/lib/staticImages'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  alternates: { canonical: '/gallery' },
  title: 'גלריית עבודות — תמתגילי',
  description: 'גלריית עבודות נבחרות של תמתגילי - מיתוג לאירועים ומתנות מותאמות אישית.',
}

// All approved local gallery photos (the siteImages collection is empty).
const FALLBACK_IMAGES: GalleryItem[] = staticImagesFor('gallery').map((img) => ({
  id: img.id,
  url: img.imageUrl,
  alt: img.name,
  category: undefined,
}))

async function loadGallery(): Promise<GalleryItem[]> {
  try {
    const { getImagesByCategory } = await import('@/lib/db')
    const imgs = await getImagesByCategory('gallery')
    if (imgs && imgs.length) {
      return imgs.map((img) => ({
        id: img.id,
        url: img.imageUrl,
        alt: img.name,
        category: undefined,
      }))
    }
  } catch (err) {
    console.warn('[gallery] using fallback images', err)
  }
  return FALLBACK_IMAGES
}

const EVENT_EXAMPLES: GalleryItem[] = [
  { id: 'bar-mitzvah-omer', url: '/gallery/bar-mitzvah-omer.jpg', alt: 'מארז בר מצווה של עומר רפאלי חוגג 13 עם שוקולדים ממותגים', category: undefined },
]

// Blurry / washed-out / near-duplicate shots kept out of the gallery grid.
const EXCLUDED_URLS = new Set([
  '/gallery/bat-mitzvah-tehel.jpg',
  '/gallery/gallery-22.jpg',
  '/gallery/gallery-07.jpg',
  '/gallery/gallery-23.jpg',
  '/gallery/branded-wafer-pink-2.jpg',
])

export default async function GalleryPage() {
  const loaded = await loadGallery()
  const seen = new Set<string>()
  const items = [...EVENT_EXAMPLES, ...loaded].filter((i) => {
    if (EXCLUDED_URLS.has(i.url) || seen.has(i.url)) return false
    seen.add(i.url)
    return true
  })
  return (
    <div className="bg-[#FFFAF7]"><div className="container mx-auto px-4 py-12 md:py-16">
      <header className="text-center mb-10">
        <h1 className="text-3xl md:text-5xl font-bold font-display text-text-dark mb-3">גלריית עבודות</h1>
        <p className="text-text-dark/70 max-w-2xl mx-auto">
          הצצה לעבודות נבחרות שיצרנו ללקוחות שלנו. לחצו על תמונה להגדלה.
        </p>
      </header>
      <GalleryClient items={items} />
    </div>
    </div>
  )
}
