import Image from 'next/image'
import Link from 'next/link'

export default function SeoLanding({ title, intro, image, bullets, links }: {
  title: string
  intro: string
  image: string
  bullets: string[]
  links: { href: string; label: string }[]
}) {
  return (
    <main className="container mx-auto px-4 py-12 md:py-16">
      <div className="grid lg:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="text-3xl md:text-5xl font-black text-text-dark leading-tight">{title}</h1>
          <p className="mt-5 text-lg text-text-dark/75 leading-relaxed">{intro}</p>
          <ul className="mt-6 space-y-3 text-text-dark/85">
            {bullets.map((b) => <li key={b}>✓ {b}</li>)}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="https://wa.me/972524796726" className="rounded-2xl bg-[#25D366] text-white font-bold px-5 py-3">דברו איתנו בוואטסאפ</a>
            {links.map((l) => <Link key={l.href} href={l.href} className="rounded-2xl border-2 border-primary px-5 py-3 font-bold text-text-dark">{l.label}</Link>)}
          </div>
        </div>
        <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border-2 border-primary-soft">
          <Image src={image} alt={title} fill className="object-cover" sizes="(max-width:1024px) 100vw, 50vw" priority />
        </div>
      </div>
    </main>
  )
}
