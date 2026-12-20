import type { Metadata } from 'next'
import { Suspense } from 'react'
import ProductsClient from '@/components/product/ProductsClient'
import { getActiveProducts } from '@/lib/db'
import type { Product } from '@/lib/types'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = {
  title: 'מוצרים ממותגים לאירועים וימי הולדת — תמתגילי',
  description: 'קטלוג מוצרים ממותגים בעיצוב אישי לימי הולדת, ועדים ועסקים. משלוח לכל הארץ, הכנה שבוע וחצי מראש לפחות.',
  alternates: { canonical: '/products' },
}

export default async function ProductsPage() {
  let products: Product[] = []
  try {
    products = await getActiveProducts()
  } catch (err) {
    console.error('[products] failed to load products', err)
  }
  const sorted = [...products].sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
  // Firestore Timestamps are not serializable to client components.
  const serializable = JSON.parse(JSON.stringify(sorted)) as Product[]
  return (<Suspense fallback={<div className="container mx-auto px-4 py-12 text-center">טוען מוצרים…</div>}><ProductsClient initialProducts={serializable} /></Suspense>)
}
