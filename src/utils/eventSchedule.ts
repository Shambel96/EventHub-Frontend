import type { Event } from '../types/event'

export const eventStatuses = {
  planned: { label: 'Upcoming', badge: 'bg-blue-50 text-blue-800' },
  ongoing: { label: 'Ongoing', badge: 'bg-emerald-50 text-emerald-800' },
  passed: { label: 'Past', badge: 'bg-slate-100 text-slate-700' },
  undated: { label: 'Undated', badge: 'bg-amber-50 text-amber-800' },
}

export type EventStatus = keyof typeof eventStatuses

export function getEventStatus(event: Event, now: number): EventStatus {
  const start = event.startDate ? Date.parse(event.startDate) : NaN
  if (!Number.isFinite(start)) return 'undated'
  if (start > now) return 'planned'

  const end = event.endDate ? Date.parse(event.endDate) : start + (event.durationMinutes ?? 0) * 60_000
  return end > start && end < now ? 'passed' : 'ongoing'
}

const dateFormat = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' })

export function formatEventStart(date?: string | null) {
  const timestamp = date ? Date.parse(date) : NaN
  return Number.isFinite(timestamp) ? dateFormat.format(timestamp) : 'Not scheduled'
}
