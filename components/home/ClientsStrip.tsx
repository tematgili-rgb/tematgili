'use client'

import Image from 'next/image'
import { useEffect, useRef, useState, type CSSProperties } from 'react'

type Client = { name: string; logo?: string; styled?: string }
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
  { name: 'עיריית נהריה', logo: '/clients/nahariya.png' },
  { name: 'משרד החינוך מחוז חיפה', logo: '/clients/education-haifa.png' },
  { name: 'מועצה מקומית אבן יהודה', logo: '/clients/even-yehuda.png' },
  { name: 'קק״ל — קרן קימת לישראל', logo: '/clients/kkl.jpg' },
  { name: 'בית ספר בסמת חיפה', logo: '/clients/basmat.png' },
  { name: 'מילגם', logo: '/clients/milgam.png' },
]

const ROTATE_MS = 2800

export default function ClientsStrip() {
  const [active, setActive] = useState(0)
  const [labelActive, setLabelActive] = useState(0)
  const [labelVisible, setLabelVisible] = useState(true)
  const [reduced, setReduced] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const labelInitializedRef = useRef(false)
  const touchStartRef = useRef<{ x: number; y: number } | null>(null)
  const N = CLIENTS.length

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sm = window.matchMedia('(max-width: 640px)')
    const update = () => {
      setReduced(mq.matches)
      setIsMobile(sm.matches)
    }
    update()
    mq.addEventListener('change', update)
    sm.addEventListener('change', update)
    return () => {
      mq.removeEventListener('change', update)
      sm.removeEventListener('change', update)
    }
  }, [])

  const startInterval = () => {
    if (intervalRef.current) clearInterval(intervalRef.current)
    intervalRef.current = setInterval(() => {
      if (!document.hidden) setActive((current) => (current + 1) % N)
    }, ROTATE_MS)
  }

  useEffect(() => {
    if (reduced) return
    startInterval()
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced, N])

  useEffect(() => {
    if (!labelInitializedRef.current) {
      labelInitializedRef.current = true
      setLabelActive(active)
      setLabelVisible(true)
      return
    }

    if (reduced) {
      setLabelActive(active)
      setLabelVisible(true)
      return
    }

    // Keep the previous label until the incoming logo is close to center,
    // so a screenshot mid-transition never pairs one logo with another name.
    setLabelVisible(false)
    const timer = window.setTimeout(() => {
      setLabelActive(active)
      setLabelVisible(true)
    }, 430)

    return () => window.clearTimeout(timer)
  }, [active, reduced])

  const goTo = (index: number) => {
    setActive(index)
    if (!reduced) startInterval()
  }

  const slotFor = (index: number) => {
    let delta = ((index - active) % N + N) % N
    if (delta > Math.floor(N / 2)) delta -= N
    return delta
  }

  const transformFor = (slot: number): CSSProperties => {
    const transition = reduced
      ? 'none'
      : 'transform 800ms cubic-bezier(0.22, 1, 0.36, 1), opacity 700ms ease'
    if (slot === 0) {
      return { transform: 'translate3d(-50%, -50%, 0) rotateY(0deg) scale(1)', opacity: 1, zIndex: 30, transition }
    }
    if (slot === 1 || slot === -1) {
      const direction = slot === 1 ? 1 : -1
      return {
        transform: `translate3d(calc(-50% + ${direction * (isMobile ? 205 : 300)}px), calc(-50% - 18px), -150px) rotateY(${-direction * 30}deg) scale(0.88)`,
        opacity: 0.82,
        zIndex: 20,
        transition,
      }
    }
    if (slot === 2 || slot === -2) {
      const direction = slot === 2 ? 1 : -1
      return {
        transform: `translate3d(calc(-50% + ${direction * (isMobile ? 380 : 520)}px), calc(-50% - 34px), -360px) rotateY(${-direction * 44}deg) scale(${isMobile ? 0 : 0.62})`,
        opacity: isMobile ? 0 : 0.38,
        zIndex: 10,
        transition,
        pointerEvents: isMobile ? 'none' : undefined,
      }
    }
    return {
      transform: 'translate3d(-50%, -50%, -600px) scale(0)',
      opacity: 0,
      zIndex: 0,
      pointerEvents: 'none',
      transition,
    }
  }

  return (
    <section className="overflow-hidden bg-bg-soft py-12 md:py-16">
      <div className="container mx-auto px-4">
        <h2 className="text-center text-2xl font-black text-text-dark md:text-3xl">בין לקוחותינו</h2>
      </div>

      <div
        className="relative mx-auto mt-2 h-[330px] w-full max-w-5xl touch-pan-y md:h-[360px]"
        role="region"
        aria-roledescription="קרוסלה"
        aria-label="לקוחות תמתגילי"
        style={{ perspective: '1400px' }}
        onTouchStart={(event) => {
          const touch = event.touches[0]
          touchStartRef.current = { x: touch.clientX, y: touch.clientY }
        }}
        onTouchEnd={(event) => {
          const start = touchStartRef.current
          touchStartRef.current = null
          if (!start) return
          const touch = event.changedTouches[0]
          const dx = touch.clientX - start.x
          const dy = touch.clientY - start.y
          if (Math.abs(dx) < 45 || Math.abs(dy) > Math.abs(dx)) return
          goTo(dx < 0 ? (active + 1) % N : (active - 1 + N) % N)
        }}
      >
        <div className="relative h-full w-full" style={{ perspective: '1400px', transformStyle: 'preserve-3d' }}>
          {CLIENTS.map((client, index) => {
            const slot = slotFor(index)
            const isActive = slot === 0
            return (
              <div
                key={client.name}
                aria-hidden={!isActive}
                role={isActive ? undefined : 'button'}
                aria-label={isActive ? undefined : `הצג ${client.name}`}
                tabIndex={isActive ? -1 : 0}
                onClick={isActive ? undefined : () => goTo(index)}
                onKeyDown={isActive ? undefined : (event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault()
                    goTo(index)
                  }
                }}
                className="absolute left-1/2 top-[46%] flex h-[190px] w-[248px] cursor-pointer items-center justify-center rounded-[1.7rem] border border-primary-soft bg-white px-7 py-6 shadow-[0_22px_55px_rgba(31,31,46,0.13)] md:h-[210px] md:w-[320px]"
                style={{ ...transformFor(slot), transformStyle: 'preserve-3d', willChange: 'transform, opacity' }}
              >
                {client.logo ? (
                  <span className="relative block h-full w-full">
                    <Image
                      src={client.logo}
                      alt={`לוגו ${client.name}`}
                      fill
                      sizes="(max-width: 768px) 210px, 270px"
                      className="object-contain"
                    />
                  </span>
                ) : (
                  <span className={`text-center text-3xl font-black leading-tight ${client.styled || 'text-text-dark'}`}>
                    {client.name}
                  </span>
                )}
              </div>
            )
          })}
        </div>

        <div
          className="absolute bottom-10 left-1/2 z-40 whitespace-nowrap rounded-full bg-white/95 px-5 py-2 text-sm font-bold text-text-dark shadow-md backdrop-blur transition-[opacity,transform] duration-200 ease-out"
          style={{
            opacity: labelVisible ? 1 : 0,
            transform: `translate(-50%, ${labelVisible ? '0' : '4px'})`,
          }}
          aria-hidden={!labelVisible}
        >
          {CLIENTS[labelActive].name}
        </div>

        <div className="absolute bottom-2 left-1/2 z-40 flex -translate-x-1/2 items-center gap-1.5" aria-label="בחירת לקוח">
          {CLIENTS.map((client, index) => (
            <button
              key={client.name}
              type="button"
              onClick={() => goTo(index)}
              aria-label={client.name}
              aria-current={index === active || undefined}
              className={`h-2 rounded-full transition-all duration-300 ${index === active ? 'w-6 bg-accent' : 'w-2 bg-text-dark/20 hover:bg-text-dark/40'}`}
            />
          ))}
        </div>
        <div className="sr-only" aria-live="polite">
          לקוח {labelActive + 1} מתוך {N}: {CLIENTS[labelActive].name}
        </div>
      </div>
    </section>
  )
}
