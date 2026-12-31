import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  alternates: { canonical: '/faq' },
  title: 'שאלות נפוצות — תמתגילי',
  description: 'תשובות לשאלות נפוצות על מוצרי המיתוג, בלי מינימום הזמנה בימי הולדת, זמני אספקה, התאמה אישית ועוד.',
}

const FAQ: { q: string; a: string }[] = [
  {
    q: 'מהי כמות מינימלית להזמנה?',
    a: 'במוצרי ימי ההולדת אין מינימום הזמנה. במארזי מתנות לעובדים בונים מארז לפי תקציב וכמות בוואטסאפ.',
  },
  {
    q: 'תוך כמה זמן אקבל את ההזמנה?',
    a: 'יש להזמין לפחות שבועיים לפני האירוע, ולכן כדאי להזמין מוקדם ככל האפשר לפני תאריך האירוע.',
  },
  {
    q: 'איך מתבצע המשלוח?',
    a: 'מספקים לכל הארץ. עלות המשלוח היא 50 ש״ח לכל הארץ. במשלוח גדול או חריג, עלות המשלוח תתומחר בנפרד ותאושר מראש בהצעת המחיר. המחיר כולל את המוצר והמיתוג, לא כולל משלוח.',
  },
  {
    q: 'אפשר לקבל עיצוב מותאם אישית?',
    a: 'בוודאי! זו ההתמחות שלנו. כל הזמנה מקבלת התאמה לפי הצבעים, השם, התאריך והנושא של האירוע. לפני ההדפסה נשלח שרטוט/הדמיה לאישור.',
  },
  {
    q: 'האם המחירים באתר יכולים להשתנות?',
    a: 'המחירים עשויים להתעדכן מעת לעת. המחיר המחייב יאושר בהצעת המחיר או באישור ההזמנה, ולאחר אישור ההזמנה לא ישתנה.',
  },
  {
    q: 'אילו אמצעי תשלום אתם מקבלים?',
    a: 'אמצעי התשלום ותנאי התשלום יסוכמו איתכם בוואטסאפ בעת ההזמנה, לפני אישור סופי.',
  },
  {
    q: 'מה מדיניות ההחזרות?',
    a: 'הזמנה אישית לא ניתנת לביטול לאחר ההזמנה. אם המוצר פגום או שיש טעות שלנו, נתקן, נחליף או נחזיר את מחיר המוצר במלואו, בלי דמי ביטול.',
  },
  {
    q: 'האם אפשר לקבל דוגמה לפני הזמנה גדולה?',
    a: 'שאלו אותנו בוואטסאפ לפני הזמנה גדולה ונבדוק מה אפשרי לפי המוצר והכמות.',
  },
  {
    q: 'עטיפות השוקולד כשרות?',
    a: 'לפרטי הכשרות של מוצר ספציפי, שאלו אותנו בוואטסאפ לפני ההזמנה ונאשר מולכם את המוצר המדויק.',
  },
  {
    q: 'אפשר להזמין מארזי מתנות לעובדים לפי תקציב?',
    a: 'כן. בונים מארז ממותג לוועדים, חברות ועסקים לפי תקציב, כמות ומיתוג החברה. שלחו הודעה בוואטסאפ 052-479-6726 עם כמות ותאריך.',
  },
]

export default function FaqPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  }

  return (
    <div className="container mx-auto px-4 py-12 md:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="text-center mb-10">
        <h1 className="text-3xl md:text-5xl font-bold font-display text-text-dark mb-3">שאלות נפוצות</h1>
        <p className="text-text-dark/70 max-w-2xl mx-auto">
          לא מצאתם תשובה? <Link href="/contact" className="text-accent hover:underline">פנו אלינו</Link>.
        </p>
      </header>

      <div className="max-w-3xl mx-auto space-y-3">
        {FAQ.map((item, i) => (
          <details
            key={i}
            className="group bg-white rounded-2xl border-2 border-primary-soft p-5 shadow-sm open:border-primary"
          >
            <summary className="cursor-pointer list-none flex justify-between items-start gap-4 font-semibold text-text-dark text-lg">
              <span>{item.q}</span>
              <span
                aria-hidden
                className="text-primary text-2xl transition-transform group-open:rotate-45 leading-none select-none"
              >
                +
              </span>
            </summary>
            <p className="mt-3 text-text-dark/80 leading-relaxed">{item.a}</p>
          </details>
        ))}
      </div>
    </div>
  )
}
