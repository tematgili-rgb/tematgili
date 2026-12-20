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

async function fetchCollectionRest<T extends { id: string }>(name: string): Promise<T[]> {
  const res = await fetch(`${FIRESTORE_REST_BASE}/${name}?pageSize=100`, {
    cache: 'no-store',
  })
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
  try {
    const items = await withTimeout(sdkLoad())
    if (items.length) return items
    console.error(`[db] ${name} SDK returned empty, trying Firestore REST`)
  } catch (err) {
    console.error(`[db] ${name} SDK failed, trying Firestore REST`, err)
  }
  const items = await fetchCollectionRest<T>(name)
  return items
    .filter((item) => item.isActive === true)
    .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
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

export async function getActiveProducts(): Promise<Product[]> {
  return withRestFallback<Product>(COLLECTIONS.products, () =>
    queryDocuments<Product>(
      COLLECTIONS.products,
      [{ field: 'isActive', op: '==', value: true }],
      'sortOrder'
    )
  )
}

export async function getFeaturedProducts(): Promise<Product[]> {
  return queryDocuments<Product>(
    COLLECTIONS.products,
    [
      { field: 'isActive', op: '==', value: true },
      { field: 'isFeatured', op: '==', value: true },
    ],
    'sortOrder'
  )
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const product = await withTimeout(getBySlugOrId<Product>(COLLECTIONS.products, slug)).catch((err) => {
    console.error('[db] product SDK lookup failed, trying Firestore REST', err)
    return null
  })
  if (product) return product
  let decoded = slug.trim()
  try { decoded = decodeURIComponent(decoded) } catch {}
  const norm = (v: string) => v.trim().toLowerCase()
  const products = await fetchCollectionRest<Product>(COLLECTIONS.products)
  return (
    products.find(
      (item) => norm(String(item.slug || '')) === norm(decoded) || norm(item.id) === norm(decoded)
    ) || null
  )
}

export async function getProductsByCategory(cat: ProductCategoryId): Promise<Product[]> {
  return queryDocuments<Product>(
    COLLECTIONS.products,
    [
      { field: 'category', op: '==', value: cat },
      { field: 'isActive', op: '==', value: true },
    ],
    'sortOrder'
  )
}

export async function getApprovedReviews(): Promise<Review[]> {
  return queryDocuments<Review>(
    COLLECTIONS.reviews,
    [{ field: 'status', op: '==', value: 'approved' }],
    'createdAt'
  )
}

export async function getApprovedReviewsByCategory(cat: ProductCategoryId): Promise<Review[]> {
  return queryDocuments<Review>(
    COLLECTIONS.reviews,
    [
      { field: 'status', op: '==', value: 'approved' },
      { field: 'productCategory', op: '==', value: cat },
    ],
    'createdAt'
  )
}

export async function getImagesByCategory(
  cat: SiteImage['category']
): Promise<SiteImage[]> {
  return queryDocuments<SiteImage>(
    COLLECTIONS.siteImages,
    [
      { field: 'category', op: '==', value: cat },
      { field: 'isActive', op: '==', value: true },
    ],
    'sortOrder'
  )
}

export async function getActivePackages(): Promise<Package[]> {
  return withRestFallback<Package>(COLLECTIONS.packages, () =>
    queryDocuments<Package>(
      COLLECTIONS.packages,
      [{ field: 'isActive', op: '==', value: true }],
      'sortOrder'
    )
  )
}

export async function getPackageBySlug(slug: string): Promise<Package | null> {
  const pkg = await withTimeout(getBySlugOrId<Package>(COLLECTIONS.packages, slug)).catch((err) => {
    console.error('[db] package SDK lookup failed, trying Firestore REST', err)
    return null
  })
  if (pkg) return pkg
  let decoded = slug.trim()
  try { decoded = decodeURIComponent(decoded) } catch {}
  const norm = (v: string) => v.trim().toLowerCase()
  const packages = await fetchCollectionRest<Package>(COLLECTIONS.packages)
  return (
    packages.find(
      (item) => norm(String(item.slug || '')) === norm(decoded) || norm(item.id) === norm(decoded)
    ) || null
  )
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
  const all = await getAllDocuments<EventType>(COLLECTIONS.eventTypes)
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
  const fs = ensureFirebase()
  const snap = await getDoc(doc(fs, COLLECTIONS.settings, 'site'))
  if (!snap.exists()) return null
  return snap.data() as Settings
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
