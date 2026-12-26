'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'

type Client = { name: string; logo?: string; styled?: string; caption?: boolean }
const CLIENTS: Client[] = [
  { name: 'כללית מחוז דרום', logo: '/clients/clalit.png' },
  { name: 'בית חולים אברבנאל', logo: '/clients/abarbanel.png' },
  { name: 'בגירה מערכות', logo: '/clients/bagira.png' },
  { name: 'עיריית מעלה אדומים', logo: '/clients/maale-adumim.png' },
  { name: 'ישראל היום', logo: '/clients/israel-hayom.png' },
  { name: 'מקור ראשון', logo: '/clients/makor-rishon.png' },
  { name: 'For Real', logo: '/clients/for-real.png' },
  { name: 'MASAV', logo: '/clients/masav.png' },
  { name: 'MNS', logo: '/clients/mns.jpg' },
  { name: 'Genpact', logo: '/clients/genpact.png' },
  { name: 'אגודת חינוך נהלל', styled: 'text-green-800' },
  { name: 'תיכון חוגים חיפה', logo: '/clients/hugim.png' },
  { name: 'גן ארז', styled: 'text-green-700' },
  { name: 'עיריית נהריה', logo: '/clients/nahariya.png', caption: true },
  { name: 'משרד החינוך מחוז חיפה', logo: '/clients/education-haifa.png', caption: true },
  { name: 'מועצה מקומית אבן יהודה', logo: '/clients/even-yehuda.png', caption: true },
  { name: 'קק״ל — קרן קימת לישראל', logo: '/clients/kkl.jpg' },
]

export default function ClientsStrip() {
  const trackRef = useRef<HTMLUListElement>(null)
  const pausedRef = useRef(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setInterval(() => {
      const track = trackRef.current
      if (!track || pausedRef.current) return
      const first = track.querySelector<HTMLElement>('li')
      const step = first ? first.offsetWidth + 12 : 220
      const maxScroll = track.scrollWidth - track.clientWidth
      if (Math.abs(track.scrollLeft) >= maxScroll - 8) {
        track.scrollTo({ left: 0, behavior: 'smooth' })
      } else {
        track.scrollBy({ left: -step, behavior: 'smooth' })
      }
    }, 2600)
    return () => window.clearInterval(timer)
  }, [])

  const move = (direction: 1 | -1) => {
    const track = trackRef.current
    if (!track) return
    const first = track.querySelector<HTMLElement>('li')
    const step = first ? first.offsetWidth + 12 : 220
    track.scrollBy({ left: direction * step, behavior: 'smooth' })
  }

  return (
    <section className="py-12 md:py-16 bg-bg-soft overflow-hidden">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-black text-text-dark text-center">
          בין לקוחותינו
        </h2>
        <div className="relative mt-8 max-w-6xl mx-auto">
          <ul
            ref={trackRef}
            aria-label="קרוסלת לקוחות"
            onMouseEnter={() => { pausedRef.current = true }}
            onMouseLeave={() => { pausedRef.current = false }}
            onTouchStart={() => { pausedRef.current = true }}
            onTouchEnd={() => { window.setTimeout(() => { pausedRef.current = false }, 3500) }}
            className="flex gap-3 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {CLIENTS.map((client) => (
              <li
                key={client.name}
                className="snap-start shrink-0 basis-[46%] sm:basis-[31%] lg:basis-[23%] rounded-2xl border border-primary-soft bg-white px-4 py-4 flex flex-col items-center justify-center gap-2 min-h-[128px]"
              >
                {client.logo ? (
                  <span className="relative block h-16 w-full max-w-[180px]">
                    <Image src={client.logo} alt={`לוגו ${client.name}`} fill sizes="180px" className="object-contain" />
                  </span>
                ) : (
                  <span className={`flex h-16 items-center text-center text-xl font-black leading-tight ${client.styled || 'text-text-dark'}`}>{client.name}</span>
                )}
                {client.caption && <span className="text-center text-sm font-bold text-text-dark">{client.name}</span>}
              </li>
            ))}
          </ul>
          <div className="mt-3 flex items-center justify-center gap-3">
            <button
              type="button"
              aria-label="הלקוחות הקודמים"
              onClick={() => move(1)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-primary-soft bg-white text-xl font-black text-text-dark shadow-sm"
            >
              ›
            </button>
            <button
              type="button"
              aria-label="הלקוחות הבאים"
              onClick={() => move(-1)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-primary-soft bg-white text-xl font-black text-text-dark shadow-sm"
            >
              ‹
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
