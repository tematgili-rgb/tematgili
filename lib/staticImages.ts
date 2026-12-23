import type { SiteImage } from './types'

const STATIC_GALLERY: SiteImage[] = Array.from({ length: 26 }, (_, i) => {
  const num = String(i + 1).padStart(2, '0')
  return {
    id: `static-gallery-${num}`,
    category: 'gallery',
    name: `עבודה ${i + 1}`,
    imageUrl: `/gallery/gallery-${num}.jpg`,
    isActive: true,
    sortOrder: i,
    createdAt: new Date(),
  } as SiteImage
})

STATIC_GALLERY.push(
  {
    id: 'static-gallery-pringles-shaker',
    category: 'gallery',
    name: 'פרינגלס שייקר ממותג',
    imageUrl: '/gallery/pringles-shaker.jpg',
    isActive: true,
    sortOrder: 26,
    createdAt: new Date(),
  } as SiteImage,
  {
    id: 'static-gallery-pringles-regular',
    category: 'gallery',
    name: 'פרינגלס רגיל ממותג',
    imageUrl: '/gallery/pringles-regular.jpg',
    isActive: true,
    sortOrder: 27,
    createdAt: new Date(),
  } as SiteImage,
  {
    id: 'static-gallery-branded-chocolate',
    category: 'gallery',
    name: 'שוקולד עלית ממותג',
    imageUrl: '/gallery/branded-chocolate.jpg',
    isActive: true,
    sortOrder: 28,
    createdAt: new Date(),
  } as SiteImage,
  {
    id: 'static-gallery-employee-gift-box',
    category: 'gallery',
    name: 'מארז מתנה לעובדים',
    imageUrl: '/gallery/employee-gift-box.jpg',
    isActive: true,
    sortOrder: 29,
    createdAt: new Date(),
  } as SiteImage,
  {
    id: 'static-gallery-branded-can-1',
    category: 'gallery',
    name: 'פחית במגוון מילויים 1',
    imageUrl: '/gallery/branded-can-1.jpg',
    isActive: true,
    sortOrder: 30,
    createdAt: new Date(),
  } as SiteImage,
  {
    id: 'static-gallery-branded-can-2',
    category: 'gallery',
    name: 'פחית במגוון מילויים 2',
    imageUrl: '/gallery/branded-can-2.jpg',
    isActive: true,
    sortOrder: 31,
    createdAt: new Date(),
  } as SiteImage,
  {
    id: 'static-gallery-branded-can-3',
    category: 'gallery',
    name: 'פחית פיצוחים יום האישה',
    imageUrl: '/gallery/branded-can-3.jpg',
    isActive: true,
    sortOrder: 32,
    createdAt: new Date(),
  } as SiteImage,
  {
    id: 'static-gallery-branded-can-4',
    category: 'gallery',
    name: 'פחית סוכריות יום האישה',
    imageUrl: '/gallery/branded-can-4.jpg',
    isActive: true,
    sortOrder: 33,
    createdAt: new Date(),
  } as SiteImage,
  {
    id: 'static-gallery-branded-can-5',
    category: 'gallery',
    name: 'פחית פיצוחים שנה חדשה',
    imageUrl: '/gallery/branded-can-5.jpg',
    isActive: true,
    sortOrder: 34,
    createdAt: new Date(),
  } as SiteImage,
  {
    id: 'static-gallery-branded-can-6',
    category: 'gallery',
    name: 'פחית ורודה גילוי מוקדם',
    imageUrl: '/gallery/branded-can-6.jpg',
    isActive: true,
    sortOrder: 35,
    createdAt: new Date(),
  } as SiteImage,
  {
    id: 'static-gallery-branded-can-7',
    category: 'gallery',
    name: 'מארז חג שמח עם פחיות',
    imageUrl: '/gallery/branded-can-7.jpg',
    isActive: true,
    sortOrder: 36,
    createdAt: new Date(),
  } as SiteImage,
  {
    id: 'static-gallery-marshmallow-spiral',
    category: 'gallery',
    name: 'מרשמלו ספירלה ממותג',
    imageUrl: '/gallery/marshmallow-spiral.jpg',
    isActive: true,
    sortOrder: 37,
    createdAt: new Date(),
  } as SiteImage,
  {
    id: 'static-gallery-branded-chocolate-pink',
    category: 'gallery',
    name: 'שוקולד ממותג ורוד לחברות',
    imageUrl: '/gallery/branded-chocolate-pink.jpg',
    isActive: true,
    sortOrder: 38,
    createdAt: new Date(),
  } as SiteImage,
  {
    id: 'static-gallery-branded-wafer-pink-1',
    category: 'gallery',
    name: 'ופל שוקולד ממותג ורוד 1',
    imageUrl: '/gallery/branded-wafer-pink-1.jpg',
    isActive: true,
    sortOrder: 39,
    createdAt: new Date(),
  } as SiteImage,
  {
    id: 'static-gallery-branded-wafer-pink-2',
    category: 'gallery',
    name: 'ופל שוקולד ממותג ורוד 2',
    imageUrl: '/gallery/branded-wafer-pink-2.jpg',
    isActive: true,
    sortOrder: 40,
    createdAt: new Date(),
  } as SiteImage,
  {
    id: 'static-gallery-marshmallow-spiral-hello-kitty',
    category: 'gallery',
    name: 'מרשמלו ספירלה הלו קיטי',
    imageUrl: '/gallery/marshmallow-spiral-hello-kitty.jpg',
    isActive: true,
    sortOrder: 41,
    createdAt: new Date(),
  } as SiteImage,
  {
    id: 'static-gallery-marshmallow-spiral-lavi',
    category: 'gallery',
    name: 'מרשמלו ספירלה יום הולדת',
    imageUrl: '/gallery/marshmallow-spiral-lavi.jpg',
    isActive: true,
    sortOrder: 42,
    createdAt: new Date(),
  } as SiteImage,
  {
    id: 'static-gallery-popcorn-box-spiderman',
    category: 'gallery',
    name: 'קופסת פופקורן ספיידרמן',
    imageUrl: '/gallery/popcorn-box-spiderman.jpg',
    isActive: true,
    sortOrder: 43,
    createdAt: new Date(),
  } as SiteImage,
  {
    id: 'static-gallery-reading-queen',
    category: 'gallery',
    name: 'מתנת מלכת הקריאה עם דמות הילדה',
    imageUrl: '/gallery/reading-queen.jpg',
    isActive: true,
    sortOrder: 44,
    createdAt: new Date(),
  } as SiteImage,
  {
    id: 'static-gallery-purim-employee-box',
    category: 'gallery',
    name: 'מארזי עובדים לחג פורים עם יין וצנצנות',
    imageUrl: '/gallery/purim-employee-box.jpg',
    isActive: true,
    sortOrder: 45,
    createdAt: new Date(),
  } as SiteImage,
  {
    id: 'static-gallery-purim-employee-bag',
    category: 'gallery',
    name: 'מארז חג פורים בשקית שקופה עם יין וצנצנות',
    imageUrl: '/gallery/purim-employee-bag.jpg',
    isActive: true,
    sortOrder: 46,
    createdAt: new Date(),
  } as SiteImage,
  {
    id: 'static-gallery-end-year-students',
    category: 'gallery',
    name: 'מארז סוף שנה לתלמידים עם אוזניות, רמקול אורות ומטען נייד',
    imageUrl: '/gallery/end-year-students.jpg',
    isActive: true,
    sortOrder: 47,
    createdAt: new Date(),
  } as SiteImage,
  {
    id: 'static-gallery-light-speaker-avigail',
    category: 'gallery',
    name: 'רמקול אורות ממותג עם שם אביגיל',
    imageUrl: '/gallery/light-speaker-avigail.jpg',
    isActive: true,
    sortOrder: 48,
    createdAt: new Date(),
  } as SiteImage,
)

const STATIC_LOGO: SiteImage[] = [
  {
    id: 'static-logo-main',
    category: 'logo',
    name: 'לוגו ראשי',
    imageUrl: '/logo.png',
    isActive: true,
    sortOrder: 0,
    createdAt: new Date(),
  } as SiteImage,
]

const ABOUT_URLS = [
  { name: 'חגיגת יום הולדת מעוצבת', url: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&q=80' },
  { name: 'עיצוב מיתוג מוצרים', url: 'https://images.unsplash.com/photo-1607344645866-009c320b63e0?w=800&q=80' },
]

const STATIC_ABOUT: SiteImage[] = ABOUT_URLS.map((a, i) => ({
  id: `static-about-${i + 1}`,
  category: 'about' as const,
  name: a.name,
  imageUrl: a.url,
  isActive: true,
  sortOrder: i,
  createdAt: new Date(),
} as SiteImage))

export function staticImagesFor(cat: SiteImage['category']): SiteImage[] {
  if (cat === 'gallery') return STATIC_GALLERY
  if (cat === 'logo') return STATIC_LOGO
  if (cat === 'about') return STATIC_ABOUT
  return []
}

export function getStaticSiteImages(): SiteImage[] {
  return [
    ...STATIC_LOGO,
    ...STATIC_GALLERY,
    ...STATIC_ABOUT,
  ]
}
