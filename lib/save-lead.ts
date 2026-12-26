import { adminDb } from '@/lib/firebase-admin'
import { FieldValue } from 'firebase-admin/firestore'

type LeadData = Record<string, string | number | boolean | undefined>

function toFirestoreValue(value: string | number | boolean) {
  if (typeof value === 'boolean') return { booleanValue: value }
  if (typeof value === 'number') return { integerValue: String(Math.floor(value)) }
  return { stringValue: value }
}

async function saveLeadViaRest(lead: LeadData): Promise<string> {
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID
  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY
  if (!projectId || !apiKey) throw new Error('Missing Firebase public config')

  const fields: Record<string, unknown> = {}
  for (const [key, value] of Object.entries(lead)) {
    if (value !== undefined) fields[key] = toFirestoreValue(value)
  }
  fields.createdAt = { timestampValue: new Date().toISOString() }

  const res = await fetch(
    `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/leads?key=${apiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fields }),
    }
  )
  if (!res.ok) throw new Error(`Firestore REST failed: ${res.status}`)
  const data = await res.json()
  return String(data.name || '').split('/').pop() || ''
}

export async function saveLead(lead: LeadData): Promise<string> {
  try {
    const ref = await adminDb.collection('leads').add({
      ...lead,
      createdAt: FieldValue.serverTimestamp(),
    })
    return ref.id
  } catch (err) {
    console.error('[save-lead] admin failed, falling back to REST', err)
    return saveLeadViaRest(lead)
  }
}
