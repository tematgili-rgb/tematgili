import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage'
import { storage, isFirebaseConfigured } from './firebase'

function ensureStorage() {
  if (!isFirebaseConfigured || !storage) throw new Error('Firebase storage is not configured')
  return storage
}
export async function uploadFile(file: File, path: string): Promise<string> {
  if (!file || file.size === 0) throw new Error('הקובץ ריק')
  if (file.size > 15 * 1024 * 1024) throw new Error('הקובץ גדול מדי (מקסימום 15MB)')
  const s = ensureStorage()
  const storageRef = ref(s, path.replace(/^\/+/, ''))
  await uploadBytes(storageRef, file, {
    contentType: file.type || 'application/octet-stream',
    cacheControl: 'public,max-age=31536000,immutable',
  })
  return getDownloadURL(storageRef)
}
export async function deleteFile(url: string): Promise<void> {
  const s = ensureStorage()
  await deleteObject(ref(s, url))
}
