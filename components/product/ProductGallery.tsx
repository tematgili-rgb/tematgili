'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, Expand } from 'lucide-react'
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog'

interface Props {
  images: string[]
  productName: string
}

export default function ProductGallery({ images, productName }: Props) {
  const safeImages = images.length > 0 ? images : []
  const [activeIdx, setActiveIdx] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [touchStart, setTouchStart] = useState<number | null>(null)

  if (safeImages.length === 0) {
    return (
      <div className="aspect-square rounded-2xl bg-primary-soft flex flex-col items-center justify-center gap-3 text-6xl">
        🎁
        <span className="text-lg font-bold text-text-dark/70">{productName}</span>
      </div>
    )
  }

  const next = () => setActiveIdx((i) => (i + 1) % safeImages.length)
  const prev = () => setActiveIdx((i) => (i - 1 + safeImages.length) % safeImages.length)

  const onTouchStart = (e: React.TouchEvent) => setTouchStart(e.touches[0].clientX)
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStart === null) return
    const dx = e.changedTouches[0].clientX - touchStart
    if (Math.abs(dx) > 40) {
      // RTL: swipe right = previous, swipe left = next
      if (dx > 0) prev()
      else next()
    }
    setTouchStart(null)
  }

  const current = safeImages[activeIdx]

  return (
    <div className="space-y-3">
      <div
        className="relative aspect-square rounded-2xl overflow-hidden bg-primary-soft border-2 border-primary-soft group"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          className="absolute inset-0 block h-full w-full cursor-zoom-in"
          aria-label={`הגדל תמונה: ${productName}`}
        >
          <Image
            src={current}
            alt={`${productName} ${activeIdx + 1}`}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-contain"
            priority
          />
        </button>
        <span
          aria-hidden="true"
          className="absolute bottom-3 left-3 z-10 bg-white/90 rounded-full p-2.5 shadow-md pointer-events-none"
        >
          <Expand className="h-4 w-4 text-text-dark" />
        </span>
        {safeImages.length > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="תמונה קודמת"
              className="absolute right-2 top-1/2 z-10 -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-2.5 shadow-md opacity-100 md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100 transition-opacity"
            >
              <ChevronRight className="h-5 w-5 text-text-dark" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="תמונה הבאה"
              className="absolute left-2 top-1/2 z-10 -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-2.5 shadow-md opacity-100 md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100 transition-opacity"
            >
              <ChevronLeft className="h-5 w-5 text-text-dark" />
            </button>
          </>
        )}
      </div>

      {safeImages.length > 1 && (
        <p className="text-center text-sm text-text-dark/60" aria-live="polite">
          תמונה {activeIdx + 1} מתוך {safeImages.length}
        </p>
      )}
      {safeImages.length > 1 && (
        <div className="grid grid-cols-5 gap-2">
          {safeImages.map((url, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`relative aspect-square rounded-2xl overflow-hidden border-2 transition-colors ${
                idx === activeIdx ? 'border-accent' : 'border-primary-soft hover:border-primary'
              }`}
              aria-label={`תמונה ${idx + 1}`}
            >
              <Image
                src={url}
                alt={`${productName} תמונה ${idx + 1}`}
                fill
                sizes="80px"
                className="object-contain"
              />
            </button>
          ))}
        </div>
      )}

      <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
        <DialogContent className="w-[96vw] max-w-5xl max-h-[94dvh] p-0 border-0 bg-transparent shadow-none">
          <DialogTitle className="sr-only">{productName}</DialogTitle>
          <div
            className="relative aspect-square max-h-[94dvh] w-full bg-black rounded-2xl overflow-hidden"
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <Image
              src={current}
              alt={`${productName} ${activeIdx + 1}`}
              fill
              sizes="100vw"
              className="object-contain"
            />
            {safeImages.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={prev}
                  aria-label="תמונה קודמת"
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-3 shadow-md"
                >
                  <ChevronRight className="h-6 w-6 text-text-dark" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="תמונה הבאה"
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-3 shadow-md"
                >
                  <ChevronLeft className="h-6 w-6 text-text-dark" />
                </button>
              </>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
