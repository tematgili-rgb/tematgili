import {
  collection,
  doc,
  getDoc,
  getDocs,
  addDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit as fbLimit,
  serverTimestamp,
  QueryConstraint,
  DocumentData,
  WhereFilterOp,
  Firestore,
} from 'firebase/firestore'
import { db, isFirebaseConfigured } from './firebase'
import { deleteFile } from './storage'
import type {
  Product,
  Lead,
  Review,
  SiteImage,
  Settings,
  Package,
  ProductCategoryId,
  Category,
  GalleryImage,
  CarouselItem,
  EventType,
} from './types'

export const COLLECTIONS = {
  products: 'products',
  leads: 'leads',
  reviews: 'reviews',
  siteImages: 'siteImages',
  packages: 'packages',
  settings: 'settings',
  categories: 'categories',
  gallery: 'gallery',
  homeCarousel: 'homeCarousel',
  eventTypes: 'eventTypes',
} as const

function stripUndefined<T extends Record<string, any>>(data: T): Record<string, any> {
  return Object.fromEntries(Object.entries(data).filter(([, v]) => v !== undefined))
}
function sortBy<T>(items:T[],field?:string):T[]{
 if(!field)return items
 return [...items].sort((a:any,b:any)=>{
  const av=a?.[field],bv=b?.[field]
  const an=typeof av==='number'?av:av?.toMillis?.()??0
  const bn=typeof bv==='number'?bv:bv?.toMillis?.()??0
  return an-bn
 })
}
function ensureFirebase(): Firestore {
  if (!isFirebaseConfigured || !db) {
    throw new Error('Firebase is not initialized')
  }
  return db
}

// Public Firestore REST fallback. The deployed server SDK query can return
// empty when Firebase env/config is unavailable in Vercel, while these
// collections are intentionally public-read. No secrets are involved.
const FIRESTORE_REST_BASE =
  'https://firestore.googleapis.com/v1/projects/tematgili-69d5f/databases/(default)/documents'

function parseFirestoreValue(value: any): any {
  if (!value || typeof value !== 'object') return null
  if ('stringValue' in value) return value.stringValue
  if ('booleanValue' in value) return value.booleanValue
  if ('integerValue' in value) return Number(value.integerValue)
  if ('doubleValue' in value) return Number(value.doubleValue)
  if ('timestampValue' in value) return new Date(value.timestampValue)
  if ('nullValue' in value) return null
  if ('arrayValue' in value) {
    return (value.arrayValue.values || []).map(parseFirestoreValue)
  }
  if ('mapValue' in value) {
    return parseFirestoreFields(value.mapValue.fields || {})
  }
  if ('referenceValue' in value) return value.referenceValue
  if ('geoPointValue' in value) return value.geoPointValue
  if ('bytesValue' in value) return value.bytesValue
  return null
}

function parseFirestoreFields(fields: Record<string, any>): Record<string, any> {
  return Object.fromEntries(
    Object.entries(fields).map(([key, value]) => [key, parseFirestoreValue(value)])
  )
}

export async function fetchCollectionRest<T extends { id: string }>(name: string): Promise<T[]> {
  const res = await fetch(`${FIRESTORE_REST_BASE}/${name}?pageSize=100`, {
    next: { revalidate: 60 },
  } as RequestInit)
  if (!res.ok) throw new Error(`Firestore REST ${name} failed: ${res.status}`)
  const json: any = await res.json()
  return (json.documents || []).map((document: any) => ({
    id: String(document.name || '').split('/').pop(),
    ...parseFirestoreFields(document.fields || {}),
  })) as T[]
}

function withTimeout<T>(promise: Promise<T>, ms = 6000): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((_, reject) => setTimeout(() => reject(new Error('Firestore SDK timeout')), ms)),
  ])
}

async function withRestFallback<T extends { id: string; isActive?: boolean; sortOrder?: number }>(
  name: string,
  sdkLoad: () => Promise<T[]>
): Promise<T[]> {
  // REST first: the Firestore client SDK hangs for seconds on the server
  // (no persistent connection), which made catalog pages take 7s+.
  // These collections are public-read, so REST is fast and cacheable.
  try {
    const items = await fetchCollectionRest<T>(name)
    const active = items
      .filter((item) => item.isActive === true)
      .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
    if (active.length) return active
    console.error(`[db] ${name} REST returned empty, trying SDK`)
  } catch (err) {
    console.error(`[db] ${name} REST failed, trying SDK`, err)
  }
  return withTimeout(sdkLoad(), 2500)
}

async function fetchApprovedReviewsRest(): Promise<Review[]> {
  const res = await fetch(`${FIRESTORE_REST_BASE}:runQuery`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      structuredQuery: {
        from: [{ collectionId: COLLECTIONS.reviews }],
        where: {
          fieldFilter: {
            field: { fieldPath: 'status' },
            op: 'EQUAL',
            value: { stringValue: 'approved' },
          },
        },
      },
    }),
  })
  if (!res.ok) throw new Error(`Firestore REST reviews failed: ${res.status}`)
  const rows: any[] = await res.json()
  return rows
    .filter((row) => row.document)
    .map((row) => ({
      id: String(row.document.name || '').split('/').pop(),
      ...parseFirestoreFields(row.document.fields || {}),
    })) as Review[]
}

export interface Filter {
  field: string
  op: WhereFilterOp
  value: unknown
}

export async function createDocument<T extends Record<string, any>>(
  name: string,
  data: T
): Promise<string> {
  const fs = ensureFirebase()
  const ref = await addDoc(collection(fs, name), {
    ...stripUndefined(data),
    createdAt: serverTimestamp(),
  })
  return ref.id
}

export async function getDocument<T>(name: string, id: string): Promise<T | null> {
  const fs = ensureFirebase()
  const snap = await getDoc(doc(fs, name, id))
  if (!snap.exists()) return null
  return { id: snap.id, ...(snap.data() as DocumentData) } as T
}

export async function updateDocument<T extends Record<string, any>>(
  name: string,
  id: string,
  data: Partial<T>
): Promise<void> {
  const fs = ensureFirebase()
  await updateDoc(doc(fs, name, id), {
    ...stripUndefined(data as Record<string, any>),
    updatedAt: serverTimestamp(),
  } as Record<string, any>)
}

export async function deleteDocument(name: string, id: string): Promise<void> {
  const fs = ensureFirebase()
  await deleteDoc(doc(fs, name, id))
}

export async function queryDocuments<T>(
  name: string,
  filters: Filter[] = [],
  orderByField?: string,
  limitCount?: number
): Promise<T[]> {
  const fs = ensureFirebase()
  const run = async (withOrder: boolean, withFilters = true) => {
    const constraints: QueryConstraint[] = withFilters
      ? filters.map((f) => where(f.field, f.op, f.value))
      : []
    if (withOrder && orderByField) constraints.push(orderBy(orderByField))
    if (limitCount && withFilters) constraints.push(fbLimit(limitCount))
    const snap = await getDocs(query(collection(fs, name), ...constraints))
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as DocumentData) })) as T[]
  }
  try {
    return await run(true)
  } catch (err) {
    // Composite indexes (where+orderBy) may be missing; retry without orderBy
    // and sort in memory instead of returning an empty page.
    console.error(`[db] query ${name} failed, retrying without orderBy`, err)
    try {
      return sortBy(await run(false), orderByField)
    } catch (err2) {
      console.error(`[db] query ${name} failed, retrying unfiltered`, err2)
      const all = await run(false, false)
      const filtered = all.filter((item: any) =>
        filters.every((f) => (f.op === '==' ? item?.[f.field] === f.value : true))
      )
      return sortBy(filtered, orderByField).slice(0, limitCount)
    }
  }
}
async function getBySlugOrId<T extends {slug?:string}>(name:string,raw:string):Promise<T|null>{
  let slug=raw.trim()
  try{slug=decodeURIComponent(slug)}catch{}
  const bySlug=await queryDocuments<T>(name,[{field:'slug',op:'==',value:slug}],undefined,1)
  if(bySlug[0])return bySlug[0]
  const byId=await getDocument<T>(name,slug).catch((e)=>{console.error(`[db] ${name}/${slug} lookup failed`,e);return null})
  if(byId)return byId
  const all=await getAllDocuments<T>(name)
  const norm=(v:string)=>v.trim().toLowerCase()
  return all.find((x:any)=>norm(String(x.slug||''))===norm(slug)||norm(String(x.id||''))===norm(slug))||null
}

export async function getAllDocuments<T>(name: string): Promise<T[]> {
  const fs = ensureFirebase()
  const snap = await getDocs(collection(fs, name))
  return snap.docs.map((d) => ({ id: d.id, ...(d.data() as DocumentData) })) as T[]
}

export async function createLead(
  lead: Omit<Lead, 'id' | 'createdAt' | 'status'> & { status?: Lead['status'] }
): Promise<string> {
  return createDocument(COLLECTIONS.leads, {
    ...lead,
    status: lead.status || 'new',
  })
}

export async function getAllLeads(): Promise<Lead[]> {
  return queryDocuments<Lead>(COLLECTIONS.leads, [], 'createdAt')
}

export async function updateLeadStatus(id: string, status: Lead['status']): Promise<void> {
  return updateDocument<Lead>(COLLECTIONS.leads, id, { status })
}

// Lead time is two weeks. Firestore copy may still say a week and a half,
// so normalize it on read until the records are edited in the admin.
export function fixLeadTimeText<T>(value: T): T {
  if (typeof value === 'string') {
    return value
      .replaceAll('בהזמנה של שבוע וחצי מראש לפחות', 'בהזמנה של שבועיים מראש לפחות')
      .replaceAll('הכנה שבוע וחצי מראש לפחות', 'הזמנה שבועיים מראש לפחות')
      .replaceAll('הזמנה שבוע וחצי מראש לפחות', 'הזמנה שבועיים מראש לפחות')
      .replaceAll('שבוע וחצי מראש לפחות', 'שבועיים מראש לפחות')
      .replaceAll('שבוע וחצי', 'שבועיים')
      .replace(/,?\s*החל מ־3 ₪ ליחידה/g, '')
      .replace(/החל מ[־-]\s*/g, '')
      // Prices live in the price badge only; drop duplicates from descriptions.
      .replace(/\s*—\s*\d+ ₪ ליחידה/g, '')
      .replace(/,?\s*\d+ ₪ ליחידה\./g, '.')
      .replace(/\s*\d+ ₪ לילד,\s*/g, ' ') as T
  }
  if (Array.isArray(value)) return value.map(fixLeadTimeText) as T
  if (
    value &&
    typeof value === 'object' &&
    !(value instanceof Date) &&
    Object.getPrototypeOf(value) === Object.prototype
  ) {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>).map(([k, v]) => [k, fixLeadTimeText(v)])
    ) as T
  }
  return value
}

// Approved product content that lives in code until edited in the admin.
const CHARACTER_DESIGN_FEATURE = 'ניתן לבחור עיצוב אישי בכל דמות'

// Which event filters (/products?event=...) each product belongs to.
// Firestore tagging was nearly empty (0 products for baby, 2 for business),
// so event links from the homepage returned empty/near-empty lists.
const PRODUCT_OCCASIONS: Record<string, string[]> = {
  'branded-chocolate': ['birthday', 'baby', 'school', 'business', 'wedding', 'holidays'],
  'branded-can-fillings': ['birthday', 'baby', 'business', 'wedding', 'holidays'],
  'branded-snack-choice': ['birthday', 'baby', 'school', 'business', 'wedding', 'holidays'],
  'branded-chocolate-wafer': ['birthday', 'baby', 'school', 'business', 'wedding', 'holidays'],
  'pringles-shaker': ['birthday', 'school'],
  'branded-pringles': ['birthday', 'school'],
  'coloring-box': ['birthday', 'school'],
  'coloring-book-colors': ['birthday', 'school'],
  'coloring-book': ['birthday', 'school'],
  'branded-piggy-bank': ['birthday', 'school', 'business', 'holidays'],
  'branded-lunch-box': ['birthday', 'school', 'business', 'holidays'],
  'branded-bottle': ['birthday', 'school', 'business', 'holidays'],
  'branded-popcorn-box': ['birthday', 'baby', 'school'],
  'branded-soap-bubbles': ['birthday', 'baby', 'school'],
  'branded-party-hat': ['birthday', 'baby', 'school'],
  'branded-marshmallow-spiral': ['birthday', 'baby', 'school', 'wedding'],
  'branded-lollipop': ['birthday', 'baby', 'school', 'wedding'],
}

// Products that also belong to another category (e.g. branded chocolate
// is sold both privately and as an employee gift).
const EXTRA_CATEGORY_ASSIGNMENTS: Record<string, string[]> = {
  'branded-chocolate': ['employee-gifts'],
  'branded-can-fillings': ['employee-gifts'],
  'chocolate-suitcase': ['employee-gifts'],
}

function applyProductOverrides(product: Product): Product {
  let result = product
  const extraCats = EXTRA_CATEGORY_ASSIGNMENTS[product.slug]
  if (extraCats?.length) {
    result = { ...result, categories: Array.from(new Set([...(result.categories || []), ...extraCats])) }
  }
  if (product.slug === 'branded-can-fillings') {
    const description =
      'פחית במגוון מילויים לבחירה: שוקולד / פיצוחים / פירות יבשים / חליטות תה ועוד, כולל עיצוב אישי ומילוי לבחירה, למעט פקאן (תוספת). הכול כלול במחיר, לא כולל משלוח.'
    result = {
      ...product,
      mainImageUrl: '/gallery/branded-can-1.jpg',
      galleryUrls: [
        '/gallery/branded-can-1.jpg',
        '/gallery/branded-can-2.jpg',
        '/gallery/branded-can-3.jpg',
        '/gallery/branded-can-4.jpg',
        '/gallery/branded-can-5.jpg',
        '/gallery/branded-can-6.jpg',
        '/gallery/branded-can-7.jpg',
        '/gallery/branded-can-8.jpg',
      ],
      shortDescription: description,
      longDescription: description,
    }
  } else if (product.slug === 'branded-marshmallow-spiral') {
    result = {
      ...product,
      mainImageUrl: '/gallery/marshmallow-spiral-hello-kitty.jpg',
      galleryUrls: [
        '/gallery/marshmallow-spiral-hello-kitty.jpg',
        '/gallery/marshmallow-spiral.jpg',
        '/gallery/marshmallow-spiral-lavi.jpg',
      ],
    }
  } else if (product.slug === 'branded-chocolate') {
    const gallery = product.galleryUrls?.length ? product.galleryUrls : [product.mainImageUrl]
    result = {
      ...product,
      galleryUrls: Array.from(new Set([...gallery, '/gallery/branded-chocolate-pink.jpg', '/gallery/branded-chocolate-israel-hayom.jpg', '/gallery/branded-chocolate-makor-rishon.jpg'])),
    }
  } else if (product.slug === 'branded-snack-choice') {
    // Gallery must show the snack itself, not the wafer photo.
    result = { ...product, galleryUrls: [product.mainImageUrl].filter(Boolean) }
  } else if (product.slug === 'branded-piggy-bank') {
    result = {
      ...product,
      mainImageUrl: '/gallery/branded-piggy-bank-crop.jpg',
      galleryUrls: ['/gallery/branded-piggy-bank-crop.jpg'],
    }
  } else if (product.slug === 'branded-lunch-box') {
    result = {
      ...product,
      mainImageUrl: '/gallery/branded-lunch-box.jpg',
      galleryUrls: ['/gallery/branded-lunch-box.jpg', '/gallery/branded-lunch-box-roei.jpg'],
    }
  } else if (['branded-bottle', 'branded-lollipop'].includes(product.slug)) {
    // No real photo exists yet for these products; the stored image shows a
    // different product, so show the clean placeholder until a real photo
    // is uploaded in the admin (then remove the slug from this list).
    result = { ...product, mainImageUrl: '', galleryUrls: [] }
  } else if (product.slug === 'branded-chocolate-wafer') {
    result = {
      ...product,
      galleryUrls: [product.mainImageUrl, '/gallery/branded-wafer-pink-1.jpg', '/gallery/branded-wafer-pink-2.jpg'].filter(Boolean),
    }
  } else if (product.slug === 'branded-popcorn-box') {
    result = {
      ...product,
      mainImageUrl: '/gallery/popcorn-box-spiderman.jpg',
      galleryUrls: ['/gallery/popcorn-box-spiderman.jpg'],
    }
  }
  // "בלי מינימום הזמנה" already shows next to the price; keep the feature
  // list free of repeats and make sure every product states the lead time.
  const LEAD_TIME_FEATURE = 'הזמנה שבועיים מראש לפחות'
  let features = Array.from(
    new Set((result.features || []).filter((f) => f.trim() !== 'בלי מינימום הזמנה'))
  )
  if (!features.includes(CHARACTER_DESIGN_FEATURE)) {
    features = [...features, CHARACTER_DESIGN_FEATURE]
  }
  if (!features.some((f) => f.includes('שבועיים'))) {
    features = [...features, LEAD_TIME_FEATURE]
  }
  result = { ...result, features }
  if (PRODUCT_OCCASIONS[result.slug]) {
    result = { ...result, occasions: PRODUCT_OCCASIONS[result.slug] }
  }
  result = fixLeadTimeText(result)
  // "בלי מינימום הזמנה" is stated once, next to the price; keep it out of
  // the descriptions so it does not repeat three times on the page.
  const stripNoMinimum = (s: string) =>
    (s || '')
      .replace(/,?\s*בלי מינימום הזמנה\./g, '.')
      .replace(/\.\s*בלי מינימום הזמנה(?=\.|$)/g, '')
      .replace(/\s{2,}/g, ' ')
      .replace(/\.\s*\./g, '.')
      .trim()
  result = {
    ...result,
    shortDescription: stripNoMinimum(result.shortDescription),
    longDescription: stripNoMinimum(result.longDescription),
  }
  // Drop a long description that only repeats the short one, the feature
  // list and the standard shipping/lead-time lines.
  if (result.longDescription) {
    const extra = result.longDescription
      .split('.')
      .map((s) => s.trim())
      .filter(
        (s) =>
          s &&
          !s.includes('הכול כלול במחיר') &&
          !s.includes('משלוח לכל הארץ') &&
          !s.includes('הנחת כמות') &&
          !s.includes('בעיצוב אישי לפי קונספט ושם') &&
          !s.includes('במיתוג לבחירה') &&
          !s.includes('עם שם וקונספט אישי') &&
          !result.shortDescription.includes(s)
      )
    result = { ...result, longDescription: extra.length ? `${extra.join('. ')}.` : '' }
  }
  return result
}

const NIGHT_LAMP: Product = {
  id: 'personal-night-lamp', slug: 'personal-night-lamp', category: 'gift-box',
  name: 'מנורת לילה בעיצוב אישי',
  shortDescription: 'מנורת לילה בעיצוב אישי לפי שם ודמות לבחירה. הכול כלול במחיר, לא כולל משלוח.',
  longDescription: '',
  startingPrice: 35, pricePerUnit: 35, minQuantity: 1,
  mainImageUrl: '/gallery/night-lamp-stitch.jpg', galleryUrls: ['/gallery/night-lamp-stitch.jpg'],
  features: [CHARACTER_DESIGN_FEATURE, 'הזמנה שבועיים מראש לפחות'],
  occasions: ['birthday', 'school', 'business', 'holidays'], isActive: true, isFeatured: false, sortOrder: 999,
  createdAt: new Date(),
}

const PJ_MASK_PACKAGE: Product = {
  id: 'pj-mask-birthday-package', slug: 'pj-mask-birthday-package', category: 'gift-box',
  name: 'מארז יום הולדת בעיצוב אישי',
  shortDescription: 'מכיל: חוברת צביעה, צבעים, מרשמלו ספירלה ווופל שוקולד. הכול כלול במחיר, לא כולל משלוח. משלוח לכל הארץ.',
  longDescription: '',
  startingPrice: 29, pricePerUnit: 29, minQuantity: 1,
  mainImageUrl: '/gallery/pj-mask-birthday-package.jpg',
  galleryUrls: ['/gallery/pj-mask-birthday-package.jpg'],
  features: [
    'מכיל: חוברת צביעה, צבעים, מרשמלו ספירלה ווופל שוקולד',
    CHARACTER_DESIGN_FEATURE,
    'הזמנה שבועיים מראש לפחות',
  ],
  occasions: ['birthday', 'school'], isActive: true, isFeatured: false, sortOrder: 25,
  createdAt: new Date(),
}

const CHOCOLATE_SUITCASE: Product = {
  id: 'chocolate-suitcase', slug: 'chocolate-suitcase', category: 'gift-box', categories: ['employee-gifts'],
  name: 'מזוודת שוקולד בעיצוב אישי',
  shortDescription: 'מזוודה עם 48 שוקולדים עטופים (24 מארזים) — 300 ש״ח. ניתן לעשות 24 שוקולדים — 270 ש״ח. הכול כלול במחיר, לא כולל משלוח.',
  longDescription: '',
  startingPrice: 300, packagePrice: 300, minQuantity: 1,
  mainImageUrl: '/gallery/chocolate-suitcase.jpg',
  galleryUrls: ['/gallery/chocolate-suitcase.jpg'],
  features: [
    'מזוודה עם 48 שוקולדים עטופים (24 מארזים) — 300 ש״ח',
    'ניתן לעשות 24 שוקולדים — 270 ש״ח',
    CHARACTER_DESIGN_FEATURE,
    'הזמנה שבועיים מראש לפחות',
  ],
  occasions: ['birthday', 'school', 'business', 'holidays', 'wedding'], isActive: true, isFeatured: false, sortOrder: 26,
  createdAt: new Date(),
}

const WINTER_BOX: Product = {
  id: 'winter-box', slug: 'winter-box', category: 'employee-gifts',
  name: 'מארז חורף',
  shortDescription: 'המארזי חורף המושלמים שלנו 🌧️',
  longDescription: '',
  startingPrice: 0, minQuantity: 1,
  mainImageUrl: '/gallery/winter-box-1.jpg',
  galleryUrls: ['/gallery/winter-box-1.jpg', '/gallery/winter-box-2.jpg'],
  features: [
    'סט תרמוס עם 3 כוסות 💫',
    'כרבולית פליז נעימה 💫',
    'וופל שוקולד ממותג ופחית פיצוחים עשירה 💫',
    'מארזים בכל תקציב עם אפשרות למיתוג באספקה מהירה לכל הארץ ⭐️',
  ],
  occasions: ['business', 'holidays', 'school'], isActive: true, isFeatured: false, sortOrder: 27,
  createdAt: new Date(),
}

const EXTRA_PRODUCTS: Product[] = [NIGHT_LAMP, PJ_MASK_PACKAGE, CHOCOLATE_SUITCASE, WINTER_BOX]

export async function getActiveProducts(): Promise<Product[]> {
  const products = await withRestFallback<Product>(COLLECTIONS.products, () =>
    queryDocuments<Product>(
      COLLECTIONS.products,
      [{ field: 'isActive', op: '==', value: true }],
      'sortOrder'
    )
  )
  const mapped = products.map(applyProductOverrides)
  const missing = EXTRA_PRODUCTS.filter((extra) => !mapped.some((p) => p.slug === extra.slug))
  return [...mapped, ...missing].sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
}

// Admin list: Firestore products plus code-only extras, so the admin
// products page shows the same catalog visitors see.
export async function getAllProductsAdmin(): Promise<Product[]> {
  const products = await getAllDocuments<Product>(COLLECTIONS.products)
  const mapped = products.map(applyProductOverrides)
  const missing = EXTRA_PRODUCTS.filter((extra) => !mapped.some((p) => p.slug === extra.slug))
  return [...mapped, ...missing].sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
}

export async function getFeaturedProducts(): Promise<Product[]> {
  const products = await getActiveProducts()
  return products.filter((p) => p.isFeatured)
}

async function getBySlugRestFirst<T extends { id: string; slug?: string }>(name: string, slug: string): Promise<T | null> {
  let decoded = slug.trim()
  try { decoded = decodeURIComponent(decoded) } catch {}
  const norm = (v: string) => v.trim().toLowerCase()
  try {
    const items = await fetchCollectionRest<T>(name)
    const found = items.find((item) => norm(String(item.slug || '')) === norm(decoded) || norm(item.id) === norm(decoded))
    if (found) return found
  } catch (err) {
    console.error(`[db] ${name} REST lookup failed, trying SDK`, err)
  }
  return withTimeout(getBySlugOrId<T>(name, slug), 2500).catch(() => null)
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const extra = EXTRA_PRODUCTS.find((product) => product.slug === slug)
  if (extra) return extra
  const product = await getBySlugRestFirst<Product>(COLLECTIONS.products, slug)
  return product ? applyProductOverrides(product) : null
}

export async function getProductsByCategory(cat: ProductCategoryId): Promise<Product[]> {
  const products = await getActiveProducts()
  return products.filter((p) => p.category === cat)
}

export async function getApprovedReviews(): Promise<Review[]> {
  try {
    return await fetchApprovedReviewsRest()
  } catch (err) {
    console.error('[db] reviews REST failed, trying SDK', err)
    return withTimeout(
      queryDocuments<Review>(COLLECTIONS.reviews, [{ field: 'status', op: '==', value: 'approved' }], 'createdAt'),
      2500
    ).catch(() => [])
  }
}

export async function getApprovedReviewsByCategory(cat: ProductCategoryId): Promise<Review[]> {
  const reviews = await getApprovedReviews()
  return reviews.filter((r) => r.productCategory === cat)
}

export async function getImagesByCategory(
  cat: SiteImage['category']
): Promise<SiteImage[]> {
  try {
    const items = await fetchCollectionRest<SiteImage>(COLLECTIONS.siteImages)
    const filtered = items
      .filter((i) => i.category === cat && i.isActive === true)
      .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
    if (filtered.length) return filtered
  } catch (err) {
    console.error('[db] siteImages REST failed, trying SDK', err)
  }
  return withTimeout(
    queryDocuments<SiteImage>(
      COLLECTIONS.siteImages,
      [
        { field: 'category', op: '==', value: cat },
        { field: 'isActive', op: '==', value: true },
      ],
      'sortOrder'
    ),
    2500
  )
}

const PACKAGE_OVERRIDES: Record<string, Partial<Package>> = {
  // Budget boxes are built per budget, not a fixed set of products.
  'employee-gifts': {
    includedProducts: [],
    includedItems: [
      'בניית מארז לפי תקציב וכמות',
      'מיתוג חברה, לוגו או הקדשה אישית',
      'שוקולד ממותג, פחית במגוון מילויים ומוצרים נוספים לבחירה',
    ],
  },
  'basic-birthday-package': { includedItems: ['מטבע שוקולד', 'חטיף ממותג', 'בועות סבון ממותגות'] },
  'classic-birthday-package': { imageUrl: '/gallery/gallery-16.jpg', includedItems: ['חוברת צביעה + צבעים', 'חטיף ממותג', 'מטבע שוקולד'] },
  'premium-birthday-package': {
    imageUrl: '/gallery/gallery-09.jpg',
    includedItems: ['חוברת צביעה + צבעים', 'חטיף ממותג', 'קופסת פופקורן ממותגת', 'בועות סבון ממותגות', 'כובע מסיבה ממותג'],
  },
}
function applyPackageOverrides(pkg: Package): Package {
  return fixLeadTimeText({ ...pkg, ...(PACKAGE_OVERRIDES[pkg.slug] || {}) })
}

// Bar/bat mitzvah boxes: no public price, built per budget on WhatsApp.
// They live in code (like the night lamp) until created in the admin.
const EXTRA_PACKAGES: Package[] = [
  {
    id: 'bar-mitzvah-package', slug: 'bar-mitzvah-package',
    name: 'מארז בר מצווה בעיצוב אישי',
    description:
      'מארז בר מצווה בעיצוב אישי לפי שם וקונספט, עם שוקולדים ומוצרים ממותגים לבחירה. בניית מארז לפי תקציב וכמות בוואטסאפ. הכול כלול במחיר, לא כולל משלוח. משלוח לכל הארץ, הזמנה שבועיים מראש לפחות.',
    startingPrice: 0, imageUrl: '/gallery/bar-mitzvah-omer.jpg',
    includedProducts: [],
    includedItems: ['עיצוב אישי לפי שם וקונספט', 'בניית מארז לפי תקציב וכמות', 'שוקולדים ומוצרים ממותגים לבחירה'],
    eventType: 'bar-mitzvah', isActive: true, sortOrder: 90, createdAt: new Date(),
  },
  {
    id: 'bat-mitzvah-package', slug: 'bat-mitzvah-package',
    name: 'מזכרת בת מצווה בעיצוב אישי',
    description:
      'מזכרות בת מצווה בעיצוב אישי לפי שם וקונספט, עם מוצרים ממותגים לבחירה. בניית מארז לפי תקציב וכמות בוואטסאפ. הכול כלול במחיר, לא כולל משלוח. משלוח לכל הארץ, הזמנה שבועיים מראש לפחות.',
    startingPrice: 0, imageUrl: '/gallery/bat-mitzvah-tehel.jpg',
    includedProducts: [],
    includedItems: ['עיצוב אישי לפי שם וקונספט', 'בניית מארז לפי תקציב וכמות', 'מזכרות ומוצרים ממותגים לבחירה'],
    eventType: 'bat-mitzvah', isActive: true, sortOrder: 91, createdAt: new Date(),
  },
]

export async function getActivePackages(): Promise<Package[]> {
  const packages = await withRestFallback<Package>(COLLECTIONS.packages, () =>
    queryDocuments<Package>(
      COLLECTIONS.packages,
      [{ field: 'isActive', op: '==', value: true }],
      'sortOrder'
    )
  )
  const mapped = packages.map(applyPackageOverrides)
  const missing = EXTRA_PACKAGES.filter((e) => !mapped.some((p) => p.slug === e.slug))
  return [...mapped, ...missing]
}

export async function getPackageBySlug(slug: string): Promise<Package | null> {
  const extra = EXTRA_PACKAGES.find((p) => p.slug === slug)
  if (extra) return extra
  const pkg = await getBySlugRestFirst<Package>(COLLECTIONS.packages, slug)
  return pkg ? applyPackageOverrides(pkg) : null
}

export async function getActiveCategories(): Promise<Category[]> {
  return queryDocuments<Category>(
    COLLECTIONS.categories,
    [{ field: 'isActive', op: '==', value: true }],
    'sortOrder'
  )
}

export async function getAllCategoriesAdmin(): Promise<Category[]> {
  const all = await getAllDocuments<Category>(COLLECTIONS.categories)
  return all.sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
}

// Gallery (product images library)
export async function getAllGalleryImages(): Promise<GalleryImage[]> {
  const items = await getAllDocuments<GalleryImage>(COLLECTIONS.gallery)
  return items.sort((a, b) => {
    const ta = a.createdAt instanceof Date ? a.createdAt.getTime() : (a.createdAt as any)?.toMillis?.() ?? 0
    const tb = b.createdAt instanceof Date ? b.createdAt.getTime() : (b.createdAt as any)?.toMillis?.() ?? 0
    return tb - ta
  })
}

export async function getGalleryByCategory(category: string): Promise<GalleryImage[]> {
  return queryDocuments<GalleryImage>(
    COLLECTIONS.gallery,
    [{ field: 'category', op: '==', value: category }]
  )
}

export async function createGalleryImage(
  data: Omit<GalleryImage, 'id' | 'createdAt'>
): Promise<string> {
  return createDocument(COLLECTIONS.gallery, data)
}

export async function deleteGalleryImage(id: string, imageUrl: string): Promise<void> {
  // Best-effort storage cleanup. External URLs (not Firebase Storage) will throw — swallow.
  try {
    if (imageUrl) await deleteFile(imageUrl)
  } catch (e) {
    console.warn('Storage delete skipped:', e)
  }
  await deleteDocument(COLLECTIONS.gallery, id)
}

// Home carousel
export async function getCarouselItems(): Promise<CarouselItem[]> {
  const items = await getAllDocuments<CarouselItem>(COLLECTIONS.homeCarousel)
  return items.sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
}

export async function createCarouselItem(
  data: Omit<CarouselItem, 'id' | 'createdAt'>
): Promise<string> {
  return createDocument(COLLECTIONS.homeCarousel, data)
}

export async function updateCarouselItem(
  id: string,
  data: Partial<CarouselItem>
): Promise<void> {
  return updateDocument<CarouselItem>(COLLECTIONS.homeCarousel, id, data)
}

export async function deleteCarouselItem(id: string, imageUrl: string): Promise<void> {
  try {
    if (imageUrl) await deleteFile(imageUrl)
  } catch (e) {
    console.warn('Storage delete skipped:', e)
  }
  await deleteDocument(COLLECTIONS.homeCarousel, id)
}

// Event types
export async function getActiveEventTypes(): Promise<EventType[]> {
  // Avoid the composite (isActive + sortOrder) index requirement: load all
  // then filter + sort in memory. Collection is small (~10 docs).
  let all: EventType[] = []
  try {
    all = await fetchCollectionRest<EventType>(COLLECTIONS.eventTypes)
  } catch {
    all = await withTimeout(getAllDocuments<EventType>(COLLECTIONS.eventTypes), 2500)
  }
  return all
    .filter((e) => e.isActive)
    .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
}

export async function getAllEventTypesAdmin(): Promise<EventType[]> {
  const all = await getAllDocuments<EventType>(COLLECTIONS.eventTypes)
  return all.sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
}

export async function createEventType(
  data: Omit<EventType, 'id' | 'createdAt'>
): Promise<string> {
  return createDocument(COLLECTIONS.eventTypes, data)
}

export async function updateEventType(
  id: string,
  data: Partial<EventType>
): Promise<void> {
  return updateDocument<EventType>(COLLECTIONS.eventTypes, id, data)
}

export async function deleteEventType(id: string): Promise<void> {
  return deleteDocument(COLLECTIONS.eventTypes, id)
}

export async function getSettings(): Promise<Settings | null> {
  try {
    const res = await fetch(`${FIRESTORE_REST_BASE}/${COLLECTIONS.settings}/site`, {
      next: { revalidate: 60 },
    } as RequestInit)
    if (res.ok) {
      const json: any = await res.json()
      return fixLeadTimeText(parseFirestoreFields(json.fields || {}) as Settings)
    }
  } catch (err) {
    console.error('[db] settings REST failed, trying SDK', err)
  }
  const fs = ensureFirebase()
  const snap = await withTimeout(getDoc(doc(fs, COLLECTIONS.settings, 'site')), 2500)
  if (!snap.exists()) return null
  return fixLeadTimeText(snap.data() as Settings)
}

export async function updateSettings(data: Partial<Settings>): Promise<void> {
  const fs = ensureFirebase()
  await setDoc(
    doc(fs, COLLECTIONS.settings, 'site'),
    { ...stripUndefined(data as Record<string, any>), updatedAt: serverTimestamp() },
    { merge: true }
  )
}

export { where, orderBy, fbLimit as limit }
