import ConfettiBalloons from '@/components/home/ConfettiBalloons'
import nextDynamic from 'next/dynamic'
import type { Metadata } from 'next'
import HeroSection from '@/components/home/HeroSection'
import EventTypesSection from '@/components/home/EventTypesSection'
import ProductsShowcase from '@/components/home/ProductsShowcase'
import PackagesPreviewSection from '@/components/home/PackagesPreviewSection'
import GalleryStrip from '@/components/home/GalleryStrip'
import HomeHighlightsSection from '@/components/home/HomeHighlightsSection'
import ClientsStrip from '@/components/home/ClientsStrip'
import TestimonialsSection from '@/components/home/TestimonialsSection'
import FinalCTASection from '@/components/home/FinalCTASection'
import { SITE_NAME, SITE_TAGLINE } from '@/lib/constants'

const ContactFormSection = nextDynamic(() => import('@/components/home/ContactFormSection'), {
  ssr: false,
})

// Render at request time so admin edits in Firestore (categories, event
// types, carousel, hero/CTA settings) reflect immediately without a redeploy.
export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  alternates: { canonical: 'https://www.tematgili.com/' },
  title: 'תמתגילי | מארזים ממותגים לימי הולדת ומתנות לעובדים',
  description:
    'תמתגילי — מארזים ומוצרים ממותגים בעיצוב אישי לימי הולדת, ועדים ועסקים. שוקולד ממותג, חטיפים, פרינגלס ומארזי מתנות לפי תקציב. הזמנה לפחות שבועיים מראש, משלוח לכל הארץ.',
  openGraph: {
    title: 'תמתגילי | מארזים ממותגים לימי הולדת ומתנות לעובדים',
    description:
      'מארזים ומוצרים ממותגים בעיצוב אישי לימי הולדת, ועדים ועסקים. משלוח לכל הארץ.',
    url: 'https://www.tematgili.com/',
    siteName: 'תמתגילי',
    locale: 'he_IL',
    type: 'website',
  },
}

export default function HomePage() {
  return (
    <>
      <ConfettiBalloons />
      <div className="flex flex-col">
        <div className="order-1">
          <HeroSection />
        </div>
        <div className="order-5">
          <EventTypesSection />
        </div>
        <div className="order-4">
          <ProductsShowcase />
        </div>
        <div className="order-6">
          <PackagesPreviewSection />
        </div>
        <div className="order-2">
          <HomeHighlightsSection />
        </div>
        <div className="order-3">
          <GalleryStrip />
        </div>
        <div className="order-7">
          <ClientsStrip />
        </div>
        <div className="order-8">
          <TestimonialsSection />
        </div>
        <div className="order-9">
          <ContactFormSection />
        </div>
        <div className="order-10">
          <FinalCTASection />
        </div>
      </div>
    </>
  )
}
