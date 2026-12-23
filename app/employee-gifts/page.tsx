import type { Metadata } from 'next'
import SeoLanding from '@/components/home/SeoLanding'
export const metadata: Metadata = {
  title: 'מתנות ממותגות לעובדים ומארזים לוועדים — תמתגילי',
  description: 'מארזי מתנות ממותגים לעובדים, ועדים וחברות במיתוג החברה ובהתאמה לתקציב. משלוח לכל הארץ, הזמנה שבועיים מראש לפחות.',
  alternates: { canonical: '/employee-gifts' },
}
export default function Page() {
  return <SeoLanding title="מתנות ממותגות לעובדים" intro="מארזי מתנות לוועדים, חברות ועסקים, במיתוג החברה ובהתאמה לתקציב שלכם. מתאים לחגים, סוף שנה, ימי הולדת לעובדים ואירועי חברה." image="/gallery/employee-gift-box.jpg" bullets={['בניית מארז לפי תקציב וכמות','מיתוג חברה, לוגו או הקדשה אישית','שוקולד, פחיות, חטיפים ומוצרים ממותגים','משלוח לכל הארץ, הזמנה שבועיים מראש לפחות']} links={[{href:'/packages/employee-gifts',label:'למארזי עובדים'},{href:'/products',label:'למוצרים ממותגים'}]} galleryTitle="מגוון מארזים לעובדים לדוגמה" gallerySubtitle="כל מארז נבנה לפי תקציב, כמות ומיתוג החברה. לחצו על תמונה להגדלה." gallery={[{src:'/gallery/employee-box-1.jpg',alt:'מארז עובדים עם שמיכה ויומן'},{src:'/gallery/employee-box-2.jpg',alt:'מארז עובדים עם מחברת ובקבוק'},{src:'/gallery/employee-box-3.jpg',alt:'מארז עובדים חורפי'},{src:'/gallery/employee-box-4.jpg',alt:'מארז עובדים עם שמיכה ותרמוס'},{src:'/gallery/purim-employee-box.jpg',alt:'מארזי עובדים לחג פורים עם יין וצנצנות ממותגות'},{src:'/gallery/purim-employee-bag.jpg',alt:'מארז חג פורים בשקית שקופה עם יין וצנצנות ממותגות'},{src:'/gallery/power-bank-clalit.jpg',alt:'מטענים ניידים ממותגים כללית מחוז דרום'}]} />
}
