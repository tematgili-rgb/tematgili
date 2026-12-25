import Link from 'next/link'
import Image from 'next/image'
import { BriefcaseBusiness, CakeSlice, Heart, MessageCircle, PackageCheck, Truck } from 'lucide-react'
import { SITE_NAME } from '@/lib/constants'

const cards = [
  {
    badge: 'עם שם ותמונה של הילד',
    title: 'ימי הולדת',
    text: 'שם ותמונת הילד על כל מוצר, כדי שכל ילד ירגיש מיוחד',
    button: 'למארזי יום הולדת',
    href: '/birthday-branded-packages',
    image: '/gallery/branded-lunch-box.jpg',
    alt: 'לאנץ׳ בוקס ליום הולדת עם דמות ילדה',
    icon: CakeSlice,
    buttonClass: 'bg-[#b94a5f] hover:bg-[#a63e52]',
  },
  {
    badge: 'לוגו והקדשה אישית',
    title: 'מתנות לעובדים',
    text: 'לוגו והקדשה אישית לפי תקציב',
    button: 'למתנות לעסקים',
    href: '/employee-gifts',
    image: '/gallery/employee-box-1.jpg',
    alt: 'מארז מתנה ממותג לעובדים',
    icon: BriefcaseBusiness,
    buttonClass: 'bg-neutral-900 hover:bg-neutral-700',
  },
]

const benefits = [
  { icon: Truck, title: 'משלוח', text: 'לכל הארץ' },
  { icon: PackageCheck, title: 'הזמנה', text: 'שבועיים מראש' },
  { icon: Heart, title: 'בלי', text: 'מינימום הזמנה' },
]

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#fffaf7]">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-32 -right-24 h-96 w-96 rounded-full bg-[#f7cbd3]/70 blur-3xl" />
        <div className="absolute top-1/3 -left-32 h-96 w-96 rounded-full bg-[#f9e3d8]/80 blur-3xl" />
        <div className="absolute -bottom-40 right-1/4 h-[28rem] w-[28rem] rounded-full bg-[#f6d7de]/60 blur-3xl" />
        <span className="absolute left-[12%] top-24 h-1.5 w-1.5 rounded-full bg-[#c9a45c]/70" />
        <span className="absolute right-[18%] top-40 h-2 w-2 rounded-full bg-[#e8a7b4]/70" />
        <span className="absolute bottom-32 left-[24%] h-1.5 w-1.5 rounded-full bg-[#c9a45c]/60" />
      </div>

      <div className="container relative mx-auto px-4 pb-12 pt-5 md:pb-16 lg:pb-20">
        <div className="mx-auto max-w-3xl text-center">
          <Image
            src="/logo.png"
            alt={SITE_NAME}
            width={918}
            height={314}
            priority
            className="mx-auto h-24 w-auto sm:h-28 lg:h-32"
          />
          <h1 className="mt-2 text-4xl font-black leading-[1.12] text-neutral-900 md:text-6xl">
            <span className="block text-[#b94a5f]">מתנות ממותגות</span>
            <span className="block">לכל אירוע</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-neutral-700 md:text-xl md:leading-8">
            מארזים אישיים עם שם, תמונה ולוגו, בדיוק כמו שדמיינתם
          </p>
        </div>

        <div className="mx-auto mt-8 grid max-w-6xl gap-5 lg:grid-cols-2">
          {cards.map((card) => {
            const Icon = card.icon
            return (
              <article
                key={card.title}
                className="overflow-hidden rounded-[2rem] border border-[#f0d5da] bg-white/75 shadow-[0_18px_50px_rgba(185,74,95,0.12)] backdrop-blur"
              >
                <div className="grid min-h-[280px] grid-cols-2 items-stretch sm:min-h-[320px]">
                  <div className="relative m-3 overflow-hidden rounded-[1.5rem] bg-[#fff7f3] sm:m-4">
                    <Image
                      src={card.image}
                      alt={card.alt}
                      fill
                      priority={card.title === 'ימי הולדת'}
                      sizes="(max-width: 1024px) 45vw, 280px"
                      className="object-contain"
                    />
                  </div>
                  <div className="flex flex-col justify-center py-5 pe-4 ps-1 text-right sm:pe-6">
                    <span className="mb-3 inline-flex w-fit items-center gap-1.5 rounded-full bg-[#fbe9ed] px-3 py-1 text-xs font-bold text-[#9c3f52] sm:text-sm">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      {card.badge}
                    </span>
                    <h2 className="text-2xl font-black leading-tight text-neutral-900 sm:text-4xl">
                      {card.title}
                    </h2>
                    <p className="mt-3 text-sm leading-6 text-neutral-700 sm:text-lg sm:leading-7">
                      {card.text}
                    </p>
                    <Link
                      href={card.href}
                      className={`mt-5 inline-flex min-h-12 items-center justify-center rounded-full px-4 text-sm font-black text-white shadow-lg transition hover:scale-[1.02] active:scale-[0.98] sm:px-6 sm:text-base ${card.buttonClass}`}
                    >
                      {card.button}
                    </Link>
                  </div>
                </div>
              </article>
            )
          })}
        </div>

        <div className="mx-auto mt-5 grid max-w-4xl grid-cols-3 overflow-hidden rounded-[1.75rem] border border-[#f0d5da] bg-white/80 shadow-sm">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <div
                key={benefit.title}
                className={`flex flex-col items-center px-2 py-4 text-center sm:py-5 ${index > 0 ? 'border-r border-[#f0d5da]' : ''}`}
              >
                <span className="mb-2 flex h-11 w-11 items-center justify-center rounded-full bg-[#fbe9ed] text-[#b94a5f]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <strong className="text-sm text-neutral-900 sm:text-base">{benefit.title}</strong>
                <span className="text-xs text-neutral-600 sm:text-sm">{benefit.text}</span>
              </div>
            )
          })}
        </div>

        <a
          href="https://wa.me/972524796726"
          target="_blank"
          rel="noopener noreferrer"
          className="mx-auto mt-5 flex min-h-16 max-w-2xl items-center justify-center gap-3 rounded-full bg-[#22b85c] px-6 text-center text-white shadow-[0_16px_35px_rgba(34,184,92,0.28)] transition hover:scale-[1.01] active:scale-[0.99]"
        >
          <MessageCircle className="h-7 w-7 shrink-0" aria-hidden="true" />
          <span>
            <strong className="block text-lg leading-6 sm:text-xl">דברו איתנו בוואטסאפ</strong>
            <span className="block text-xs sm:text-sm">נשמח לעזור לכם למתג את האירוע הבא</span>
          </span>
        </a>
      </div>
    </section>
  )
}
