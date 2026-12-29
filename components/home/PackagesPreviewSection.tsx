import Link from 'next/link'
import Image from 'next/image'
import { Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { getActivePackages } from '@/lib/db'
import WhatsAppButton from '@/components/common/WhatsAppButton'
import PriceNote from '@/components/common/PriceNote'
import type { Package } from '@/lib/types'

export default async function PackagesPreviewSection() {
  let packages: Package[] = []
  try {
    packages = (await getActivePackages()).slice(0, 3)
  } catch (err) {
    console.error('[home packages] failed to load packages', err)
    packages = []
  }

  if (packages.length === 0) return null

  return (
    <section className="py-16 md:py-24 bg-cream/40">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-black text-text-dark">
            חבילות מוכנות לאירועים פופולריים
          </h2>
          <p className="text-text-dark/70 mt-3 text-lg">
            פתרונות מלאים לאירוע שלם — במחיר משתלם
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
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
                <h3 className="text-xl font-bold text-text-dark">{pkg.name}</h3>
                {pkg.startingPrice > 0 && (
                  <p className="text-2xl font-black text-accent">{pkg.startingPrice} ש״ח</p>
                )}
                {(pkg.startingPrice > 0 ? (pkg.includedItems?.length || pkg.includedProducts?.length || 0) > 0 : true) && (
                  <p className="text-sm text-text-dark/70 flex items-center gap-2 flex-1">
                    <Check className="h-4 w-4 text-accent shrink-0" />
                    <span>{pkg.startingPrice > 0 ? `כוללת ${pkg.includedItems?.length || pkg.includedProducts.length} מוצרים` : 'בניית מארז לפי תקציב וכמות'}</span>
                  </p>
                )}
                <div className="flex items-center justify-between pt-4 border-t border-primary-soft">
                  {pkg.startingPrice <= 0 && (
                    <WhatsAppButton source="home_packages" label="לפי תקציב בוואטסאפ" message={`היי! אני מתעניין/ת ב${pkg.name}. אשמח לבנות מארז לפי תקציב.`} />
                  )}
                  <Button asChild variant="outline" size="sm">
                    <Link href={`/packages/${pkg.slug}`}>פרטים נוספים</Link>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <PriceNote className="mt-6 text-center" />

        <div className="text-center mt-10">
          <Button asChild size="lg" className="bg-accent text-white hover:bg-accent/90">
            <Link href="/packages">ראו את כל החבילות</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
