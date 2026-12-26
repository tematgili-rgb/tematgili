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
  { name: 'קק״ל — קרן קימת לישראל', logo: '/clients/kkl.jpg' },
]

function ClientCard({ client, duplicate = false }: { client: Client; duplicate?: boolean }) {
  return (
    <li
      aria-hidden={duplicate || undefined}
      className="flex min-h-[118px] w-[168px] shrink-0 flex-col items-center justify-center gap-2 rounded-[1.4rem] border border-primary-soft/80 bg-white px-5 py-4 shadow-[0_10px_30px_rgba(244,168,184,0.14)] sm:w-[190px]"
    >
      {client.logo ? (
        <span className="relative block h-16 w-full max-w-[150px]">
          <Image
            src={client.logo}
            alt={duplicate ? '' : `לוגו ${client.name}`}
            fill
            sizes="150px"
            className="object-contain"
          />
        </span>
      ) : (
        <span className={`flex h-16 items-center text-center text-xl font-black leading-tight ${client.styled || 'text-text-dark'}`}>
          {client.name}
        </span>
      )}
      {client.caption && (
        <span className="text-center text-[13px] font-bold leading-tight text-text-dark">{client.name}</span>
      )}
    </li>
  )
}

export default function ClientsStrip() {
  return (
    <section className="overflow-hidden bg-bg-soft py-12 md:py-16">
      <style>{`
        @keyframes clients-marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .clients-marquee-track {
          animation: clients-marquee 42s linear infinite;
          will-change: transform;
        }
        .clients-marquee:hover .clients-marquee-track,
        .clients-marquee:active .clients-marquee-track {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .clients-marquee-track { animation: none; }
        }
      `}</style>
      <div className="container mx-auto px-4">
        <h2 className="text-center text-2xl font-black text-text-dark md:text-3xl">
          בין לקוחותינו
        </h2>
      </div>
      <div
        dir="ltr"
        className="clients-marquee relative mt-8 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_7%,black_93%,transparent)]"
        aria-label="קרוסלת לקוחות נעה"
      >
        <ul className="clients-marquee-track flex w-max gap-3 px-3 py-2">
          {CLIENTS.map((client) => (
            <ClientCard key={client.name} client={client} />
          ))}
          {CLIENTS.map((client) => (
            <ClientCard key={`duplicate-${client.name}`} client={client} duplicate />
          ))}
        </ul>
      </div>
    </section>
  )
}
