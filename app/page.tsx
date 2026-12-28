import ConfettiBalloons from '@/components/home/ConfettiBalloons'
import nextDynamic from 'next/dynamic'
import type { Metadata } from 'next'
import HeroSection from '@/components/home/HeroSection'
import EventTypesSection from '@/components/home/EventTypesSection'
import ProductsShowcase from '@/components/home/ProductsShowcase'
import PackagesPreviewSection from '@/components/home/PackagesPreviewSection'
import GalleryStrip from '@/components/home/GalleryStrip'
import HomeHighlightsSection, { HomeHighlightsBottom } from '@/components/home/HomeHighlightsSection'
import ClientsStrip from '@/components/home/ClientsStrip'
import TestimonialsSection from '@/components/home/TestimonialsSection'
import FinalCTASection from '@/components/home/FinalCTASection'
import ScrollMotion from '@/components/home/ScrollMotion'
import { SITE_NAME, SITE_TAGLINE } from '@/lib/constants'

const ContactFormSection = nextDynamic(() => import('@/components/home/ContactFormSection'), {
  ssr: false,
})

// Cache the homepage briefly so it loads fast; admin edits appear within a minute.
export const revalidate = 60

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
      <ScrollMotion />
      <div className="flex flex-col">
        <div className="order-1">
          <HeroSection />
        </div>
        <div className="order-7" data-scroll-reveal data-motion="events">
          <EventTypesSection />
        </div>
        <div className="order-6" data-scroll-reveal data-motion="products">
          <ProductsShowcase />
        </div>
        <div className="order-8" data-scroll-reveal data-motion="packages">
          <PackagesPreviewSection />
        </div>
        <div className="order-2">
          <HomeHighlightsSection />
        </div>
        <div className="order-5" data-scroll-reveal data-motion="gallery">
          <GalleryStrip />
        </div>
        <div className="order-3">
          <ClientsStrip />
        </div>
        <div className="order-4">
          <HomeHighlightsBottom />
        </div>
        <div className="order-9" data-scroll-reveal data-motion="testimonials">
          <TestimonialsSection />
        </div>
        <div className="order-10" data-scroll-reveal data-motion="contact">
          <ContactFormSection />
        </div>
        <div className="order-11" data-scroll-reveal data-motion="final">
          <FinalCTASection />
        </div>
      </div>
    </>
  )
}
