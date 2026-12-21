import type { Metadata } from 'next'
import SeoLanding from '@/components/home/SeoLanding'
export const metadata: Metadata = {
  title: 'מתנות ליום המחנך לצוות החינוכי — תמתגילי',
  description: 'מתנות ממותגות ליום המחנך לצוות בית הספר והגן, בהקדשה אישית ובהתאמה לתקציב הוועד. משלוח לכל הארץ, הזמנה שבוע וחצי מראש לפחות.',
  alternates: { canonical: '/teacher-day' },
}
export default function Page() {
  return <SeoLanding title="מתנות ליום המחנך" intro="מתנות ממותגות לצוות החינוכי, בהקדשה אישית ובהתאמה לתקציב של הוועד. מארזים, מחברות, בקבוקים, כוסות ושוקולד ממותג למורות, גננות וסייעות." image="/gallery/teacher-day-1.jpg" bullets={['בניית מארז לפי תקציב וכמות','הקדשה אישית עם שם המחנכת או הצוות','מתאים לוועדי הורים, בתי ספר וגנים','משלוח לכל הארץ, הכנה שבוע וחצי מראש לפחות']} links={[{href:'/employee-gifts',label:'למארזי עובדים'},{href:'/products',label:'לכל המוצרים'}]} galleryTitle="מוצרים ליום המחנך" gallery={[1,2,3,4,5,6,7,8].map((n) => ({ src: `/gallery/teacher-day-${n}.jpg`, alt: `מתנה ליום המחנך ${n}` }))} />
}
