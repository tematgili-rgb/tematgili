import type { Metadata } from 'next'
import LeadFormInline from '@/components/forms/LeadFormInline'
import ContactDetails from './ContactDetails'

export const metadata: Metadata = {
  alternates: { canonical: '/contact' },
  title: 'צור קשר — תמתגילי',
  description: 'יצירת קשר עם תמתגילי - מוצרי מיתוג מודפסים בהתאמה אישית לאירועים ומתנות.',
}

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-12 md:py-16">
      <header className="text-center mb-10">
        <h1 className="text-3xl md:text-5xl font-bold font-display text-text-dark mb-3">צור קשר</h1>
        <p className="text-text-dark/70 max-w-2xl mx-auto">
          נשמח לשמוע מכם! מלאו את הטופס או דברו איתנו ישירות בוואטסאפ.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
        <div className="bg-white rounded-2xl p-6 md:p-8 border-2 border-primary-soft shadow-sm">
          <h2 className="text-xl font-bold mb-4 text-text-dark">השאירו פרטים</h2>
          <LeadFormInline source="contact_page" />
        </div>

        <div className="space-y-6">
          <ContactDetails />

          <div className="bg-primary-soft/60 rounded-2xl p-6 md:p-8 border-2 border-primary-soft shadow-sm">
            <h2 className="text-xl font-bold mb-3 text-text-dark">משלוח לכל הארץ</h2>
            <p className="text-text-dark/80 leading-relaxed">
              מספקים לכל הארץ, בהזמנה של שבועיים מראש לפחות. אין קבלת קהל במקום —
              ההזמנה מתבצעת בוואטסאפ או בטופס שבאתר.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
