const CLIENTS = [
  'כללית מחוז דרום',
  'בית חולים אברבנאל',
  'בגירה מערכות',
  'עיריית מעלה אדומים',
  'ישראל היום',
  'מקור ראשון',
  'For Real',
  'MASAV',
  'MNS',
  'Genpact',
  'אגודת חינוך נהלל',
  'תיכון חוגים חיפה',
]

export default function ClientsStrip() {
  return (
    <section className="py-12 md:py-16 bg-bg-soft">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-black text-text-dark text-center">
          עבדנו עם חברות, בתי ספר וארגונים
        </h2>
        <ul className="mt-8 flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
          {CLIENTS.map((name) => (
            <li
              key={name}
              className="rounded-full border border-primary-soft bg-white px-5 py-2.5 font-bold text-text-dark/60"
            >
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
