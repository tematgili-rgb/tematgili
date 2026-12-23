import Image from 'next/image'

type Client = { name: string; logo?: string; styled?: string; caption?: boolean }
const CLIENTS: Client[] = [
  { name: 'כללית מחוז דרום', logo: '/clients/clalit.png' },
  { name: 'בית חולים אברבנאל', logo: '/clients/abarbanel.png' },
  { name: 'בגירה מערכות', logo: '/clients/bagira.png' },
  { name: 'עיריית מעלה אדומים', logo: '/clients/maale-adumim.png' },
  { name: 'ישראל היום', logo: '/clients/israel-hayom.png' },
  { name: 'מקור ראשון', logo: '/clients/makor-rishon.png' },
  { name: 'For Real', logo: '/clients/for-real.png' },
  { name: 'MASAV', logo: '/clients/masav.png' },
  { name: 'MNS', logo: '/clients/mns.jpg' },
  { name: 'Genpact', logo: '/clients/genpact.png' },
  { name: 'אגודת חינוך נהלל', styled: 'text-green-800' },
  { name: 'תיכון חוגים חיפה', logo: '/clients/hugim.png' },
  { name: 'גן ארז', styled: 'text-green-700' },
  { name: 'עיריית נהריה', logo: '/clients/nahariya.png', caption: true },
  { name: 'משרד החינוך מחוז חיפה', logo: '/clients/education-haifa.png', caption: true },
  { name: 'מועצה מקומית אבן יהודה', logo: '/clients/even-yehuda.png', caption: true },
]

export default function ClientsStrip() {
  return (
    <section className="py-12 md:py-16 bg-bg-soft">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-black text-text-dark text-center">
          עבדנו עם חברות, בתי ספר וארגונים
        </h2>
        <ul className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 max-w-5xl mx-auto">
          {CLIENTS.map((client) => (
            <li key={client.name} className="rounded-2xl border border-primary-soft bg-white px-4 py-4 flex flex-col items-center justify-center gap-2 min-h-[112px]">
              {client.logo ? (
                <span className="relative block h-14 w-full max-w-[170px]">
                  <Image src={client.logo} alt={`לוגו ${client.name}`} fill sizes="170px" className="object-contain" />
                </span>
              ) : (
                <span className={`flex h-14 items-center text-center text-xl font-black leading-tight ${client.styled || 'text-text-dark'}`}>{client.name}</span>
              )}
              {client.caption && <span className="text-center text-sm font-bold text-text-dark">{client.name}</span>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
