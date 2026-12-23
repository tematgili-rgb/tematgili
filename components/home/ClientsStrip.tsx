import Image from 'next/image'

type Client = { name: string; logo?: string; styled?: string }
const CLIENTS: Client[] = [
  { name: 'כללית מחוז דרום', logo: '/clients/clalit.png' },
  { name: 'בית חולים אברבנאל', styled: 'text-blue-900' },
  { name: 'בגירה מערכות', logo: '/clients/bagira.png' },
  { name: 'עיריית מעלה אדומים', logo: '/clients/maale-adumim.png' },
  { name: 'ישראל היום', logo: '/clients/israel-hayom.png' },
  { name: 'מקור ראשון', logo: '/clients/makor-rishon.png' },
  { name: 'For Real', styled: 'text-pink-500 lowercase tracking-tight' },
  { name: 'MASAV', logo: '/clients/masav.png' },
  { name: 'MNS', styled: 'text-text-dark tracking-widest' },
  { name: 'Genpact', logo: '/clients/genpact.png' },
  { name: 'אגודת חינוך נהלל', styled: 'text-green-800' },
  { name: 'תיכון חוגים חיפה', logo: '/clients/hugim.png' },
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
              <span className="text-sm font-bold text-text-dark/60 text-center">{client.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
