import type { Metadata } from 'next'
import SeoLanding from '@/components/home/SeoLanding'
export const metadata: Metadata = {
  title: 'שוקולד עלית ממותג לאירועים ולוועדים — תמתגילי',
  description: 'שוקולד עלית ממותג בעיצוב אישי לימי הולדת, ועדים ועסקים, 19 ש״ח ליחידה והנחת כמות מ־50 יחידות. משלוח לכל הארץ.',
  alternates: { canonical: '/branded-chocolate' },
}
export default function Page() {
  return <SeoLanding title="שוקולד ממותג בעיצוב אישי" intro="שוקולד עלית ממותג עם שם, לוגו או קונספט אישי, לימי הולדת, ועדים, חברות ואירועים. אפשר לשלב במארז שלם עם חטיפים ומוצרים ממותגים נוספים." image="/gallery/branded-chocolate.jpg" bullets={['19 ש״ח ליחידה, הנחת כמות מ־50 יחידות','עיצוב אישי לפי שם, לוגו או קונספט','הכול כלול במחיר, לא כולל משלוח','הזמנה שבועיים מראש לפחות ומשלוח לכל הארץ']} links={[{href:'/products/branded-chocolate',label:'לשוקולד הממותג'},{href:'/packages',label:'לחבילות'}]} />
}
