import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { Check, Star } from 'lucide-react'
import Image from 'next/image'
import Breadcrumbs from '@/components/common/Breadcrumbs'
import ProductGallery from '@/components/product/ProductGallery'
import ContactCTABox from '@/components/product/ContactCTABox'
import ProductShareButtons from '@/components/product/ProductShareButtons'
import CategoryPill from '@/components/product/CategoryPill'
import LeadFormInline from '@/components/forms/LeadFormInline'
import PriceNote from '@/components/common/PriceNote'
import { getProductBySlug, getApprovedReviewsByCategory } from '@/lib/db'
import { PRODUCT_SEO_COPY } from '@/lib/seo-copy'
import { googleProductCategory, merchantOfferPolicies } from '@/lib/product-schema'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.tematgili.com'

async function fetchProduct(slug: string) {
  try {
    return await getProductBySlug(slug)
  } catch (err) {
    console.error('[product] failed to load product', slug, err)
    return null
  }
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string }
}): Promise<Metadata> {
  const product = await fetchProduct(params.slug)
  if (!product) {
    return { title: 'מוצר לא נמצא' }
  }
  return {
    alternates: { canonical: `/products/${product.slug}` },
    title: `${product.name} — תמתגילי`,
    description: product.shortDescription,
    openGraph: {
      url: `/products/${product.slug}`,
      title: product.name,
      description: product.shortDescription,
      images: product.mainImageUrl ? [product.mainImageUrl] : [],
    },
  }
}

export default async function ProductDetailPage({ params }: { params: { slug: string } }) {
  const product = await fetchProduct(params.slug)
  if (!product) notFound()

  let reviews: Awaited<ReturnType<typeof getApprovedReviewsByCategory>> = []
  try {
    reviews = await getApprovedReviewsByCategory(product.category)
  } catch {
    reviews = []
  }

  const productUrl = `${SITE_URL}/products/${product.slug}`
  const galleryImages = Array.from(
    new Set([product.mainImageUrl, ...(product.galleryUrls || [])].filter(Boolean))
  ) as string[]
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.shortDescription,
    image: galleryImages.map((image) =>
      image.startsWith('http') ? image : `${SITE_URL}${image.startsWith('/') ? '' : '/'}${image}`
    ),
    category: googleProductCategory(product.category),
    brand: { '@type': 'Brand', name: 'תמתגילי' },
    ...((product.pricePerUnit || product.startingPrice) > 0
      ? {
          offers: {
            '@type': 'Offer',
            priceCurrency: 'ILS',
            price: product.pricePerUnit || product.startingPrice,
            availability: 'https://schema.org/InStock',
            url: productUrl,
            ...merchantOfferPolicies(),
          },
        }
      : {}),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="container mx-auto px-4 py-6">
        <Breadcrumbs
          items={[
            { label: 'בית', href: '/' },
            { label: 'המוצרים שלנו', href: '/products' },
            { label: product.name },
          ]}
        />
      </div>

      <section className="container mx-auto px-4 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          <div>
            <ProductGallery images={galleryImages} productName={product.name} />
          </div>

          <div className="space-y-6">
            <div className="space-y-3">
              <CategoryPill category={product.category} categories={product.categories} />
              <h1 className="text-3xl md:text-4xl font-black text-text-dark leading-tight">
                {product.name}
              </h1>
              {product.shortDescription && (
                <p className="text-lg text-text-dark/80">{product.shortDescription}</p>
              )}
            </div>

            <div className="flex items-baseline gap-3 pb-4 border-b border-primary-soft flex-wrap">
              {product.pricePerUnit && product.packagePrice ? (
                <span className="text-2xl md:text-3xl font-black text-accent">
                  ₪{product.pricePerUnit} ליח׳
                  {product.packageQuantity ? (
                    <> · ₪{product.packagePrice} ל-{product.packageQuantity} יח׳</>
                  ) : (
                    <> · ₪{product.packagePrice} לחבילה</>
                  )}
                </span>
              ) : product.pricePerUnit ? (
                <span className="text-3xl font-black text-accent">
                  ₪{product.pricePerUnit} ליח׳
                </span>
              ) : product.packagePrice ? (
                <span className="text-3xl font-black text-accent">
                  ₪{product.packagePrice}
                  {product.packageQuantity ? ` ל-${product.packageQuantity} יח׳` : ' לחבילה'}
                </span>
              ) : product.startingPrice > 0 ? (
                <span className="text-3xl font-black text-accent">
                  ₪{product.startingPrice}
                </span>
              ) : (
                <span className="text-3xl font-black text-accent">לפי תקציב בוואטסאפ</span>
              )}
              {product.startingPrice > 0 && (
                <span className="text-sm text-text-dark/60">• בלי מינימום הזמנה</span>
              )}
              <PriceNote className="w-full" />
            </div>

            {product.features?.length > 0 && (
              <div>
                <h2 className="font-bold text-text-dark mb-3">מה תקבלו:</h2>
                <ul className="space-y-2">
                  {product.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-2 text-text-dark/80">
                      <Check className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {product.longDescription && (
              <div>
                <h2 className="font-bold text-text-dark mb-2">פרטים נוספים</h2>
                <p className="text-text-dark/80 whitespace-pre-line leading-relaxed">
                  {product.longDescription}
                </p>
              </div>
            )}

            {PRODUCT_SEO_COPY[product.slug] && (
              <div>
                <h2 className="font-bold text-text-dark mb-2">למי זה מתאים?</h2>
                <p className="text-text-dark/80 leading-relaxed">{PRODUCT_SEO_COPY[product.slug]}</p>
              </div>
            )}

            <ContactCTABox productName={product.name} minQuantity={product.minQuantity} />

            <ProductShareButtons
              productName={product.name}
              productSlug={product.slug}
              productUrl={productUrl}
              productImageUrl={product.mainImageUrl}
            />
          </div>
        </div>
      </section>

      <section className="bg-primary-soft py-16">
        <div className="container mx-auto px-4 max-w-2xl">
          <div className="bg-white rounded-2xl p-6 md:p-10 border-2 border-white shadow-md">
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-black text-text-dark">
                רוצים הצעת מחיר ל{product.name}?
              </h2>
              <p className="text-text-dark/70 mt-2">השאירו פרטים ונחזור אליכם עם כל הפרטים</p>
            </div>
            <LeadFormInline source="product_page" productInterest={product.name} />
          </div>
        </div>
      </section>

      {reviews.length > 0 && (
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-black text-text-dark text-center mb-10">
              המלצות לקוחות
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {reviews.slice(0, 6).map((r) => (
                <div
                  key={r.id}
                  className="bg-bg-soft rounded-2xl border-2 border-primary-soft p-6 flex flex-col gap-3"
                >
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < r.rating ? 'fill-accent text-accent' : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-text-dark/80 flex-1">״{r.text}״</p>
                  <div className="flex items-center gap-2 pt-2 border-t border-primary-soft">
                    {r.imageUrl ? (
                      <div className="relative w-10 h-10 rounded-full overflow-hidden">
                        <Image
                          src={r.imageUrl}
                          alt={r.name}
                          fill
                          sizes="40px"
                          className="object-contain"
                        />
                      </div>
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm">
                        {r.name.charAt(0)}
                      </div>
                    )}
                    <span className="font-semibold text-text-dark text-sm">{r.name}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
