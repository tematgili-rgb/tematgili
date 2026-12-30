'use client'

import { Suspense, useEffect, useMemo, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Breadcrumbs from '@/components/common/Breadcrumbs'
import ProductCard from '@/components/product/ProductCard'
import ProductFiltersBar from '@/components/product/ProductFiltersBar'
import LeadFormInline from '@/components/forms/LeadFormInline'
import PriceNote from '@/components/common/PriceNote'
import { PRODUCT_CATEGORIES } from '@/lib/constants'
import { getActiveProducts, getAllProductsAdmin, updateDocument, deleteDocument } from '@/lib/db'
import { useAuth } from '@/hooks/useAuth'
import type { Product, ProductCategoryId } from '@/lib/types'

export default function ProductsClient({ initialProducts = [] }: { initialProducts?: Product[] }) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const selectedCategory = searchParams.get('category') || undefined
  const selectedEvent = searchParams.get('event') || undefined
  const { isAdmin } = useAuth()

  const [products, setProducts] = useState<Product[]>(initialProducts)
  const [loading, setLoading] = useState(initialProducts.length === 0)

  useEffect(() => {
    let active = true
    setLoading(true)
    if (!isAdmin && initialProducts.length > 0) { setLoading(false); return }
    const fetcher = isAdmin
      ? getAllProductsAdmin()
      : getActiveProducts()
    fetcher
      .then((list) => {
        if (!active) return
        const sorted = [...list].sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
        setProducts(sorted)
      })
      .catch(() => {
        if (active) setProducts([])
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [isAdmin, initialProducts])

  const filtered = useMemo(() => {
    return products.filter((p) => {
      if (selectedCategory && p.category !== selectedCategory && !(p.categories || []).includes(selectedCategory)) return false
      if (selectedEvent && !(p.occasions || []).includes(selectedEvent)) return false
      return true
    })
  }, [products, selectedCategory, selectedEvent])

  const updateParam = (key: string, value: string | undefined) => {
    const params = new URLSearchParams(searchParams.toString())
    if (value) params.set(key, value)
    else params.delete(key)
    const qs = params.toString()
    router.replace(qs ? `/products?${qs}` : '/products', { scroll: false })
  }

  const handleToggleActive = async (p: Product) => {
    try {
      await updateDocument<Product>('products', p.id, { isActive: !p.isActive })
      setProducts((prev) =>
        prev.map((x) => (x.id === p.id ? { ...x, isActive: !p.isActive } : x))
      )
    } catch (e) {
      console.error(e)
    }
  }

  const handleEdit = (p: Product) => {
    router.push(`/admin/products/${p.id}`)
  }

  const handleDelete = async (p: Product) => {
    if (!confirm(`למחוק את "${p.name}"?`)) return
    try {
      await deleteDocument('products', p.id)
      setProducts((prev) => prev.filter((x) => x.id !== p.id))
    } catch (e) {
      console.error(e)
      alert('שגיאה במחיקה')
    }
  }

  return (
    <>
      <div className="container mx-auto px-4 py-6">
        <Breadcrumbs items={[{ label: 'בית', href: '/' }, { label: 'המוצרים שלנו' }]} />
      </div>

      <section className="container mx-auto px-4 pb-16">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-black font-display text-text-dark">המוצרים שלנו</h1>
          <p className="text-text-dark/70 mt-3 text-lg">
            מודפס בהתאמה אישית, עם השם והעיצוב שלכם
          </p>
        </div>

        <div className="mb-8">
          <ProductFiltersBar
            categories={PRODUCT_CATEGORIES.filter((c) => products.some((p) => p.category === c.id || (p.categories || []).includes(c.id))).map((c) => ({ id: c.id, name: c.name, icon: c.icon }))}
            selectedCategory={selectedCategory}
            onCategoryChange={(v) => updateParam('category', v)}
          />
        </div>

        {selectedEvent && !loading && (
          <p className="mb-6 text-center text-text-dark/70">
            מוצגים {filtered.length} מוצרים המתאימים לאירוע שבחרתם.{' '}
            <button type="button" onClick={() => updateParam('event', undefined)} className="font-bold text-accent underline">
              הצגת כל המוצרים
            </button>
          </p>
        )}

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="aspect-[3/4] bg-primary-soft/50 rounded-2xl animate-pulse flex items-center justify-center text-4xl"
              >
                🎁
              </div>
            ))}
          </div>
        ) : filtered.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {filtered.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                adminMode={isAdmin}
                onToggleActive={handleToggleActive}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-2xl border-2 border-primary-soft">
            <div className="text-5xl mb-4">🔍</div>
            <h3 className="text-xl font-bold text-text-dark">לא מצאנו מוצרים בסינון הזה</h3>
            <p className="text-text-dark/70 mt-2">
              נסו לשנות את הסינון או צרו איתנו קשר ונכין לכם פתרון מותאם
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
                לא מצאתם מה שחיפשתם?
              </h2>
              <p className="text-text-dark/70 mt-2">השאירו פרטים ונחזור אליכם עם הצעה מותאמת</p>
            </div>
            <LeadFormInline source="catalog_bottom" />
          </div>
        </div>
      </section>
    </>
  )
}

