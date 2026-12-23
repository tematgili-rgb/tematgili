import type { Metadata } from 'next'
import SeoLanding from '@/components/home/SeoLanding'
export const metadata: Metadata = {
  title: 'מארזים ממותגים לימי הולדת בעיצוב אישי — תמתגילי',
  description: 'מארזי יום הולדת ממותגים עם שם וקונספט אישי, חבילות ב־21, 28 ו־47 ש״ח לילד, בלי מינימום הזמנה ומשלוח לכל הארץ.',
  alternates: { canonical: '/birthday-branded-packages' },
}
export default function Page() {
  return <SeoLanding title="מארזים ממותגים לימי הולדת" intro="מארז יום הולדת שלם בקונספט שהילד או הילדה אוהבים, עם שם אישי ומיתוג תואם לכל המוצרים. בוחרים חבילה מוכנה או בונים מארז ממוצרים בודדים." image="/gallery/gallery-08.jpg" bullets={['חבילות יום הולדת ב־21, 28 ו־47 ש״ח לילד','בלי מינימום הזמנה במוצרי ימי ההולדת','הכול כלול במחיר, לא כולל משלוח','הזמנה שבועיים מראש לפחות ומשלוח לכל הארץ']} links={[{href:'/packages',label:'לחבילות יום הולדת'},{href:'/products',label:'לכל המוצרים'}]} />
}
