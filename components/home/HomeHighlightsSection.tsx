import Image from 'next/image'
import Link from 'next/link'
import PriceNote from '@/components/common/PriceNote'

const paths = [
  { title: 'ימי הולדת', text: 'חבילות ומוצרים בעיצוב אישי, בלי מינימום הזמנה.', image: '/gallery/gallery-08.jpg', href: '/birthday-branded-packages' },
  { title: 'יום המחנך', text: 'מתנות ממותגות לצוות החינוכי, בהקדשה אישית ולפי תקציב הוועד.', image: '/gallery/teacher-day-1.jpg', href: '/teacher-day' },
  { title: 'ועדים ועסקים', text: 'מארזי מתנות לפי תקציב ומיתוג החברה.', image: '/gallery/employee-gift-box.jpg', href: '/employee-gifts' },
]
const favorites = [
  { title: 'פרינגלס רגיל ממותג', price: '13 ש״ח ליחידה', image: '/gallery/pringles-regular.jpg', href: '/products/branded-pringles' },
  { title: 'פרינגלס שייקר ממותג', price: '18 ש״ח ליחידה', image: '/gallery/pringles-shaker.jpg', href: '/products/pringles-shaker' },
  { title: 'שוקולד עלית ממותג', price: '19 ש״ח ליחידה', image: '/gallery/branded-chocolate.jpg', href: '/products/branded-chocolate' },
  { title: 'חטיף ממותג', price: '10 ש״ח ליחידה', image: '/gallery/gallery-12.jpg', href: '/products/branded-snack-choice' },
]

export default function HomeHighlightsSection() {
  return (
    <section className="bg-white py-14">
      <div className="container mx-auto px-4 space-y-14">
        <div data-scroll-reveal data-motion="paths">
          <h2 className="text-3xl font-black text-center text-text-dark">למי אנחנו ממתגים?</h2>
          <div className="grid md:grid-cols-3 gap-5 mt-7">
            {paths.map((p) => (
              <Link key={p.title} href={p.href} className="rounded-3xl overflow-hidden border-2 border-primary-soft bg-primary-soft/30 hover:shadow-lg transition-shadow">
                <div className="relative aspect-[16/9]"><Image src={p.image} alt={p.title} fill className="object-contain" sizes="(max-width:768px) 100vw, 50vw" /></div>
                <div className="p-5"><h3 className="text-2xl font-black text-text-dark">{p.title}</h3><p className="text-text-dark/70 mt-1">{p.text}</p></div>
              </Link>
            ))}
          </div>
        </div>
        <div data-scroll-reveal data-motion="favorites">
          <h2 className="text-3xl font-black text-center text-text-dark">המוצרים האהובים</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-7">
            {favorites.map((p) => (
              <Link key={p.title} href={p.href} className="rounded-3xl overflow-hidden border border-primary-soft bg-white hover:shadow-lg transition-shadow">
                <div className="relative aspect-square"><Image src={p.image} alt={p.title} fill className="object-contain" sizes="(max-width:768px) 50vw, 25vw" /></div>
                <div className="p-4"><h3 className="font-bold text-text-dark">{p.title}</h3><p className="text-accent font-bold">{p.price}</p></div>
              </Link>
            ))}
          </div>
          <PriceNote className="mt-4 text-center" />
        </div>
      </div>
    </section>
  )
}

export function HomeHighlightsBottom() {
  return (
    <section className="bg-white py-14">
      <div className="container mx-auto px-4 space-y-14">
        <div className="motion-signature" data-scroll-reveal data-motion="signature" aria-label="יתרונות תמתגילי">
          <div className="motion-signature-ring" aria-hidden="true" />
          <div className="motion-signature-center">
            <Image
              src="/gallery/branded-chocolate.jpg"
              alt="שוקולד עלית ממותג בעיצוב אישי"
              fill
              className="object-contain"
              sizes="(max-width: 768px) 190px, 260px"
            />
          </div>
          <span className="motion-chip motion-chip-top">עיצוב אישי</span>
          <span className="motion-chip motion-chip-right">בלי מינימום הזמנה</span>
          <span className="motion-chip motion-chip-left">משלוח לכל הארץ</span>
          <span className="motion-chip motion-chip-bottom">הזמנה שבועיים מראש</span>
        </div>
        <div className="grid lg:grid-cols-2 gap-5" data-scroll-reveal data-motion="how">
          <div className="rounded-3xl bg-primary-soft/50 p-6">
            <h2 className="text-2xl font-black text-text-dark">איך זה עובד?</h2>
            <ol className="mt-4 space-y-3 text-text-dark/80 list-decimal pr-5">
              <li>בוחרים מוצר, חבילה או מארז לפי תקציב.</li>
              <li>שולחים שם, קונספט ותאריך אירוע.</li>
              <li>מקבלים עיצוב אישי ומשלוח לכל הארץ.</li>
            </ol>
            <a href="https://wa.me/972524796726" className="inline-flex mt-6 rounded-2xl bg-[#25D366] text-white font-bold px-5 py-3">דברו איתנו בוואטסאפ</a>
          </div>
          <div className="rounded-3xl border-2 border-primary-soft p-6">
            <h2 className="text-2xl font-black text-text-dark">שאלות נפוצות</h2>
            <div className="mt-4 space-y-4 text-text-dark/80">
              <p><b>יש מינימום הזמנה?</b><br />במוצרי ימי ההולדת אין מינימום הזמנה.</p>
              <p><b>כמה זמן מראש מזמינים?</b><br />שבועיים מראש לפחות.</p>
              <p><b>מה כלול במחיר?</b><br />הכול כלול במחיר, לא כולל משלוח. משלוח לכל הארץ.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
