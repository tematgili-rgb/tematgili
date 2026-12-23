'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog'

export interface GalleryItem {
  id: string
  url: string
  alt: string
  category?: string
}

interface Props {
  items: GalleryItem[]
}

export default function GalleryClient({ items }: Props) {
  const [openIdx, setOpenIdx] = useState<number | null>(null)
  const [touchStart, setTouchStart] = useState<number | null>(null)
  const openItem = openIdx === null ? null : items[openIdx]

  const step = (dir: 1 | -1) =>
    setOpenIdx((i) => (i === null ? i : (i + dir + items.length) % items.length))

  if (items.length === 0) {
    return <p className="text-center text-text-dark/60 py-16">אין תמונות בגלריה עדיין.</p>
  }

  return (
    <>
      <div className="columns-2 md:columns-3 gap-3 md:gap-4">
        {items.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setOpenIdx(idx)}
            className="block w-full mb-3 md:mb-4 break-inside-avoid rounded-2xl overflow-hidden border-2 border-primary-soft bg-white focus:outline-none focus-visible:ring-4 focus-visible:ring-primary/40 hover:scale-[1.01] transition-transform"
            aria-label={`הגדל תמונה: ${item.alt}`}
          >
            <Image
              src={item.url}
              alt={item.alt}
              width={600}
              height={800}
              sizes="(max-width: 768px) 50vw, 33vw"
              className="w-full h-auto block object-contain bg-white"
            />
          </button>
        ))}
      </div>

      <Dialog open={!!openItem} onOpenChange={(o) => !o && setOpenIdx(null)}>
        <DialogContent className="w-[96vw] max-w-[96vw] max-h-[94dvh] p-2 flex items-center justify-center overflow-hidden">
          <DialogTitle className="sr-only">{openItem?.alt || 'תמונה'}</DialogTitle>
          {openItem && (
            <div
              className="relative flex items-center justify-center"
              onTouchStart={(e) => setTouchStart(e.touches[0].clientX)}
              onTouchEnd={(e) => {
                if (touchStart === null) return
                const dx = e.changedTouches[0].clientX - touchStart
                if (Math.abs(dx) > 40) step(dx > 0 ? -1 : 1)
                setTouchStart(null)
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={openItem.url}
                alt={openItem.alt}
                className="block w-auto h-auto max-w-full max-h-[88dvh] object-contain rounded-xl"
              />
              {items.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    aria-label="תמונה קודמת"
                    className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-2.5 shadow-md"
                  >
                    <ChevronRight className="h-6 w-6 text-text-dark" />
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    aria-label="תמונה הבאה"
                    className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-2.5 shadow-md"
                  >
                    <ChevronLeft className="h-6 w-6 text-text-dark" />
                  </button>
                  <span className="absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-black/60 px-3 py-1 text-sm text-white">
                    {(openIdx ?? 0) + 1} / {items.length}
                  </span>
                </>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}
