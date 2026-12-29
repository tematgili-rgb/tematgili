export const dynamic = 'force-dynamic'
import Link from 'next/link'
import Image from 'next/image'
import type { Metadata } from 'next'
import { Check } from 'lucide-react'
import Breadcrumbs from '@/components/common/Breadcrumbs'
import { Button } from '@/components/ui/button'
import LeadFormInline from '@/components/forms/LeadFormInline'
import WhatsAppButton from '@/components/common/WhatsAppButton'
import PriceNote from '@/components/common/PriceNote'
import { getActivePackages } from '@/lib/db'
import type { Package } from '@/lib/types'

export const metadata: Metadata = {
  alternates: { canonical: '/packages' },
  title: 'חבילות יום הולדת ומארזי מתנות לעובדים — תמתגילי',
  description: 'חבילות יום הולדת ממותגות ב־21, 28 ו־47 ש״ח ומארזי מתנות לעובדים לפי תקציב, בעיצוב אישי ובמיתוג החברה. משלוח לכל הארץ.',
}

export default async function PackagesPage() {
  let packages: Package[] = []
  try {
    packages = await getActivePackages()
  } catch (err) {
    console.error('[packages] failed to load packages', err)
    packages = []
  }

  return (
    <>
      <div className="container mx-auto px-4 py-6">
        <Breadcrumbs items={[{ label: 'בית', href: '/' }, { label: 'החבילות שלנו' }]} />
      </div>

      <section className="container mx-auto px-4 pb-16">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-black font-display text-text-dark">
            חבילות מוכנות לאירועים
          </h1>
          <p className="text-text-dark/70 mt-3 text-lg">
            פתרונות מלאים — חוסכים לכם זמן וכסף
          </p>
        </div>

        {packages.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {packages.map((pkg) => (
              <div
                key={pkg.id}
                className="bg-white rounded-2xl border-2 border-primary-soft overflow-hidden flex flex-col shadow-sm hover:shadow-md transition-shadow"
              >
                {pkg.imageUrl && (
                  <div className="relative aspect-[4/3] bg-primary-soft">
                    <Image
                      src={pkg.imageUrl}
                      alt={pkg.name}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-contain"
                    />
                  </div>
                )}
                <div className="p-6 flex flex-col gap-4 flex-1">
                  <h2 className="text-xl font-bold text-text-dark">{pkg.name}</h2>
                  {pkg.startingPrice > 0 && (
                    <p className="text-2xl font-black text-accent">{pkg.startingPrice} ש״ח</p>
                  )}
                  {pkg.description && (
                    <p className="text-sm text-text-dark/70">{pkg.description}</p>
                  )}
                  {(pkg.startingPrice > 0 ? (pkg.includedItems?.length || pkg.includedProducts?.length || 0) > 0 : true) && (
                    <p className="text-sm text-text-dark/70 flex items-center gap-2 flex-1">
                      <Check className="h-4 w-4 text-accent shrink-0" />
                      <span>{pkg.startingPrice > 0 ? `כוללת ${pkg.includedItems?.length || pkg.includedProducts.length} מוצרים` : 'בניית מארז לפי תקציב וכמות'}</span>
                    </p>
                  )}
                  {pkg.startingPrice <= 0 && (
                    <div className="pt-4 border-t border-primary-soft">
                      <WhatsAppButton source="packages_page" label="בניית מארז לפי תקציב בוואטסאפ" message={`היי! אני מתעניין/ת ב${pkg.name}. אשמח לבנות מארז לפי תקציב.`} />
                    </div>
                  )}
                  <Button asChild className="w-full bg-accent text-white hover:bg-accent/90">
                    <Link href={`/packages/${pkg.slug}`}>אנחנו רוצים לשמוע פרטים</Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-2xl border-2 border-primary-soft">
            <div className="text-5xl mb-4">🎁</div>
            <h3 className="text-xl font-bold text-text-dark">החבילות שלנו בדרך</h3>
            <p className="text-text-dark/70 mt-2">
              בינתיים, השאירו פרטים ונכין לכם הצעה מותאמת אישית
            </p>
          </div>
        )}
        <PriceNote className="mt-6 text-center" />
      </section>

      <section className="bg-primary-soft py-16">
        <div className="container mx-auto px-4 max-w-2xl">
          <div className="bg-white rounded-2xl p-6 md:p-10 border-2 border-white shadow-md">
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-black text-text-dark">
                רוצים הצעה מותאמת אישית?
              </h2>
              <p className="text-text-dark/70 mt-2">השאירו פרטים ונבנה לכם חבילה לפי האירוע שלכם</p>
            </div>
            <LeadFormInline source="packages_page" />
          </div>
        </div>
      </section>
    </>
  )
}
