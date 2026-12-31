'use client'

import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { EVENT_TYPES } from '@/lib/constants'
import { getGclid, setEnhancedConversionData, trackLeadSubmit } from '@/lib/tracking'

interface Props {
  source: string
  productInterest?: string
  className?: string
  onSuccess?: () => void
}

export default function LeadFormInline({ source, productInterest, className, onSuccess }: Props) {
  const router = useRouter()
  const formRef = useRef<HTMLFormElement>(null)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [eventType, setEventType] = useState<string>('')
  const [message, setMessage] = useState('')
  const [eventDate, setEventDate] = useState('')
  const [quantity, setQuantity] = useState('')
  const [privacy, setPrivacy] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const form = formRef.current
    if (!form || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      ([entry]) => document.body.classList.toggle('lead-form-in-view', entry.isIntersecting),
      { threshold: 0.12 }
    )
    observer.observe(form)
    return () => {
      observer.disconnect()
      document.body.classList.remove('lead-form-in-view')
    }
  }, [])

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    if (!name.trim() || !phone.trim()) {
      setError('יש למלא שם וטלפון')
      return
    }
    if (!privacy) {
      setError('יש לאשר את מדיניות הפרטיות כדי לשלוח')
      return
    }
    setSubmitting(true)
    try {
      const res = await fetch('/api/create-lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          phone,
          email: email || undefined,
          eventType: eventType || undefined,
          eventDate: eventDate || undefined,
          quantity: quantity ? Number(quantity) : undefined,
          privacyConsent: privacy,
          message: message || undefined,
          productInterest,
          source,
          gclid: getGclid(),
        }),
      })
      if (!res.ok) throw new Error('failed')
      const parts = name.trim().split(/\s+/)
      setEnhancedConversionData({
        email,
        phone,
        firstName: parts[0],
        lastName: parts[1],
      })
      trackLeadSubmit(source, 50)
      if (onSuccess) {
        onSuccess()
      } else {
        router.push('/thank-you')
      }
    } catch {
      setError('שגיאה בשליחה, נסו שוב')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form ref={formRef} onSubmit={submit} className={['space-y-4', className || ''].join(' ')}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="lead-name">שם מלא *</Label>
          <Input
            id="lead-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div>
          <Label htmlFor="lead-phone">טלפון *</Label>
          <Input
            id="lead-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
        </div>
        <div>
          <Label htmlFor="lead-email">אימייל</Label>
          <Input
            id="lead-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div>
          <Label htmlFor="lead-event-type">סוג אירוע</Label>
          <Select dir="rtl" value={eventType} onValueChange={(v) => setEventType(v)}>
            <SelectTrigger id="lead-event-type" className="text-right [&>span]:text-right">
              <SelectValue placeholder="בחרו אירוע" />
            </SelectTrigger>
            <SelectContent dir="rtl" className="text-right">
              {EVENT_TYPES.map((opt) => (
                <SelectItem key={opt.id} value={opt.id}>
                  {opt.emoji} {opt.name}
                </SelectItem>
              ))}
              <SelectItem value="other">✨ אחר</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="min-w-0">
          <Label htmlFor="lead-event-date">תאריך האירוע</Label>
          <Input
            id="lead-event-date"
            type="text"
            placeholder="dd/mm/yyyy"
            onFocus={(e) => { e.currentTarget.type = 'date' }}
            onBlur={(e) => { if (!e.currentTarget.value) e.currentTarget.type = 'text' }}
            lang="he-IL"
            value={eventDate}
            onChange={(e) => setEventDate(e.target.value)}
            className="block min-w-0 max-w-full appearance-none"
          />
        </div>
        <div className="min-w-0">
          <Label htmlFor="lead-quantity">כמות משוערת</Label>
          <Input id="lead-quantity" type="number" min="1" inputMode="numeric" value={quantity} onChange={(e) => setQuantity(e.target.value)} />
        </div>
      </div>
      <div>
        <Label htmlFor="lead-message">הודעה</Label>
        <Textarea
          id="lead-message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={4}
        />
      </div>

      <label className="flex items-start gap-2 text-sm text-text-dark/80">
        <input type="checkbox" checked={privacy} onChange={(e) => setPrivacy(e.target.checked)} required className="mt-1 h-4 w-4 accent-[#DC4848]" />
        <span>אני מאשר/ת שפרטיי יישמרו לצורך יצירת קשר לגבי הפנייה, לפי <a href="/privacy" className="underline">מדיניות הפרטיות</a>. *</span>
      </label>

      {error && <p className="text-sm text-accent">{error}</p>}

      <Button
        type="submit"
        disabled={submitting}
        className="w-full bg-accent text-white hover:bg-accent/90"
      >
        {submitting ? 'שולח...' : 'שליחה'}
      </Button>
    </form>
  )
}
