import Image from 'next/image'
import Link from 'next/link'
import GalleryClient from '@/components/gallery/GalleryClient'
import PriceNote from '@/components/common/PriceNote'

export default function SeoLanding({ title, intro, image, bullets, links, gallery, galleryTitle, gallerySubtitle }: {
  title: string
  intro: string
  image: string
  bullets: string[]
  links: { href: string; label: string }[]
  gallery?: { src: string; alt: string }[]
  galleryTitle?: string
  gallerySubtitle?: string
}) {
  return (
    <div className="container mx-auto px-4 py-12 md:py-16">
      <div className="grid lg:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="text-3xl md:text-5xl font-black text-text-dark leading-tight">{title}</h1>
          <p className="mt-5 text-lg text-text-dark/75 leading-relaxed">{intro}</p>
          <ul className="mt-6 space-y-3 text-text-dark/85">
            {bullets.map((b) => <li key={b}>✓ {b}</li>)}
          </ul>
          {bullets.some((b) => b.includes('ש״ח')) && <PriceNote className="mt-4" />}
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="https://wa.me/972524796726" target="_blank" rel="noopener noreferrer" className="rounded-2xl bg-[#25D366] text-white font-bold px-5 py-3">דברו איתנו בוואטסאפ</a>
            {links.map((l) => <Link key={l.href} href={l.href} className="rounded-2xl border-2 border-primary px-5 py-3 font-bold text-text-dark">{l.label}</Link>)}
          </div>
        </div>
        <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border-2 border-primary-soft">
          <Image src={image} alt={title} fill className="object-contain" sizes="(max-width:1024px) 100vw, 50vw" priority />
        </div>
      </div>
      {gallery && gallery.length > 0 && (
        <section className="mt-14">
          <h2 className="text-2xl md:text-3xl font-black text-text-dark text-center">{galleryTitle || 'מגוון מארזים לדוגמה'}</h2>
          <p className="mt-2 text-center text-text-dark/70">
            {gallerySubtitle || 'כל מארז נבנה לפי תקציב, כמות ומיתוג אישי. לחצו על תמונה להגדלה.'}
          </p>
          <div className="mt-6">
            <GalleryClient items={gallery.map((g) => ({ id: g.src, url: g.src, alt: g.alt }))} />
          </div>
        </section>
      )}
    </div>
  )
}
