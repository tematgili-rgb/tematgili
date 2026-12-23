import type { Metadata } from 'next'
import SeoLanding from '@/components/home/SeoLanding'
export const metadata: Metadata = {
  title: 'מתנות ליום המחנך לצוות החינוכי — תמתגילי',
  description: 'מתנות ממותגות ליום המחנך לצוות בית הספר והגן, בהקדשה אישית ובהתאמה לתקציב הוועד. משלוח לכל הארץ, הזמנה שבועיים מראש לפחות.',
  alternates: { canonical: '/teacher-day' },
}
export default function Page() {
  return <SeoLanding title="מתנות ליום המחנך" intro="מתנות ממותגות לצוות החינוכי, בהקדשה אישית ובהתאמה לתקציב של הוועד. מארזים, מחברות, בקבוקים, כוסות ושוקולד ממותג למורות, גננות וסייעות." image="/gallery/teacher-day-1.jpg" bullets={['בניית מארז לפי תקציב וכמות','הקדשה אישית עם שם המחנכת או הצוות','מתאים לוועדי הורים, בתי ספר וגנים','משלוח לכל הארץ, הזמנה שבועיים מראש לפחות']} links={[{href:'/employee-gifts',label:'למארזי עובדים'},{href:'/products',label:'לכל המוצרים'}]} galleryTitle="מוצרים ליום המחנך" gallerySubtitle="כל מארז נבנה לפי תקציב הוועד, כמות והקדשה אישית לצוות. לחצו על תמונה להגדלה." gallery={[...[2,3,4,5,6,7,8].map((n) => ({ src: `/gallery/teacher-day-${n}.jpg`, alt: `מתנה ליום המחנך ${n}` })), { src: '/gallery/reading-queen.jpg', alt: 'מתנת מלכת הקריאה עם דמות הילדה לבית ספר' }, { src: '/gallery/end-year-students.jpg', alt: 'מארז סוף שנה לתלמידים עם אוזניות, רמקול אורות ומטען נייד' }, { src: '/gallery/light-speaker-avigail.jpg', alt: 'רמקול אורות ממותג עם שם אביגיל למארז סוף שנה' }]} />
}
