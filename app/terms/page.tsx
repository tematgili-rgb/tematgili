import type { Metadata } from 'next'

export const metadata: Metadata = {
  alternates: { canonical: '/terms' },
  title: 'תקנון — תמתגילי',
  description: 'תקנון השימוש באתר תמתגילי ובשירותים המוצעים בו.',
}

export default function TermsPage() {
  return (
    <div className="container mx-auto px-4 py-12 md:py-16">
      <article className="max-w-3xl mx-auto bg-white rounded-2xl p-6 md:p-10 border-2 border-primary-soft shadow-sm">
        <h1 className="text-3xl md:text-4xl font-bold text-text-dark mb-2">תקנון</h1>
        <p className="text-text-dark/60 mb-8">עדכון אחרון: 21/12/2026</p>

        <section className="space-y-3 mb-8">
          <h2 className="text-xl font-bold text-text-dark">1. כללי</h2>
          <p className="text-text-dark/85 leading-relaxed">
            האתר מופעל על ידי תמתגילי, עוסק פטור. כתובת למסירת הודעות: אריק איינשטיין 18, עכו.
            טלפון ווואטסאפ: 052-479-6726. דוא״ל: tematgili@gmail.com. השימוש באתר ובשירותים
            המוצעים בו כפוף לתנאים שלהלן ומהווה הסכמה לתנאים אלה במלואם.
          </p>
        </section>

        <section className="space-y-3 mb-8">
          <h2 className="text-xl font-bold text-text-dark">2. אופי השירות</h2>
          <p className="text-text-dark/85 leading-relaxed">
            האתר משמש כקטלוג מוצרים ומידע על שירותי החברה. ההזמנה והרכישה מתבצעות בהתקשרות אישית
            (טלפון/וואטסאפ/אימייל) לאחר השארת פרטים והצעת מחיר ספציפית. אין באתר זה רכישה מקוונת.
          </p>
        </section>

        <section className="space-y-3 mb-8">
          <h2 className="text-xl font-bold text-text-dark">3. מחירים והצעות</h2>
          <p className="text-text-dark/85 leading-relaxed">
            המחירים המופיעים באתר הם מחירים סופיים בשקלים. העסק הוא עוסק פטור ואינו גובה מע״מ בנוסף
            למחיר. במוצרי ימי ההולדת אין מינימום הזמנה. הכול כלול במחיר, לא כולל משלוח. עלות המשלוח היא 50 ש״ח לכל הארץ. במשלוח גדול או חריג, עלות המשלוח תתומחר בנפרד ותאושר מראש בהצעת המחיר. במארזים
            לפי תקציב המחיר הסופי ייקבע בהצעת מחיר לפי כמות, עיצוב ומשלוח. הצעת מחיר תקפה ל-14 יום
            ממועד שליחתה אלא אם צוין אחרת. המחירים המופיעים באתר עשויים להתעדכן מעת לעת, בין היתר
            בעקבות שינוי בעלויות חומרי הגלם, הייצור או המשלוח. המחיר המחייב הוא המחיר שיופיע בהצעת
            המחיר או באישור ההזמנה. לאחר אישור ההזמנה, המחיר שסוכם לא ישתנה.
          </p>
        </section>

        <section className="space-y-3 mb-8">
          <h2 className="text-xl font-bold text-text-dark">4. ביטולים והחזרות</h2>
          <p className="text-text-dark/85 leading-relaxed">
            מאחר שמדובר במוצרים המיוצרים בהתאמה אישית (&quot;טובין שיוצרו במיוחד בעבור הצרכן&quot; כהגדרתם
            בחוק הגנת הצרכן), לא ניתן לבטל הזמנה לאחר אישורה. במקרה של פגם במוצר או טעות מצדנו,
            ניתן לבחור בתיקון, בהחלפה או בהחזר כספי מלא לפי מחיר המוצר, ללא דמי ביטול. לפנייה בנושא
            ביטול, פגם או טעות ניתן לפנות בוואטסאפ או בדוא״ל בצירוף תמונה.
          </p>
        </section>

        <section className="space-y-3 mb-8">
          <h2 className="text-xl font-bold text-text-dark">5. קניין רוחני</h2>
          <p className="text-text-dark/85 leading-relaxed">
            כל התכנים באתר - טקסטים, תמונות, עיצובים, לוגו - הם רכושה הבלעדי של תמתגילי ומוגנים
            בזכויות יוצרים. אין להעתיק, לשכפל, להפיץ או לעשות בהם שימוש מסחרי ללא אישור בכתב.
          </p>
        </section>

        <section className="space-y-3 mb-8">
          <h2 className="text-xl font-bold text-text-dark">6. אחריות</h2>
          <p className="text-text-dark/85 leading-relaxed">
            החברה תעשה כל מאמץ סביר לספק מוצרים איכותיים בזמן. עם זאת, אין החברה אחראית לנזק עקיף,
            תוצאתי או הפסד רווחים. אחריותה של החברה מוגבלת לערך ההזמנה הספציפית.
          </p>
        </section>

        <section className="space-y-3 mb-8">
          <h2 className="text-xl font-bold text-text-dark">7. שימוש בתמונות</h2>
          <p className="text-text-dark/85 leading-relaxed">
            הלקוח מאשר לעסק להשתמש בתמונות העבודה הסופית לצרכים שיווקיים (אתר, רשתות חברתיות,
            פורטפוליו) - אלא אם ביקש אחרת בכתב בעת ההזמנה.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-text-dark">8. סמכות שיפוט</h2>
          <p className="text-text-dark/85 leading-relaxed">
            על תקנון זה יחולו דיני מדינת ישראל. סמכות השיפוט הבלעדית בכל סכסוך תהיה לבתי המשפט
            המוסמכים בישראל בלבד.
          </p>
        </section>
      </article>
    </div>
  )
}
