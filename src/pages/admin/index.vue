<template>
  <section aria-labelledby="overview-title" class="space-y-6">
    <div>
      <header class="overview-banner relative isolate flex flex-wrap items-start justify-between gap-5 overflow-hidden rounded-3xl bg-brand-blue px-5 pb-14 pt-7 text-white sm:px-8 sm:pb-20 sm:pt-9">
        <h1 id="overview-title" class="text-3xl font-semibold tracking-tight sm:text-4xl">Admin overview</h1>
        <button
          type="button"
          :disabled="pending"
          :aria-busy="pending"
          @click="refresh()"
          class="inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-3.5 text-sm font-semibold text-white motion-safe:transition-colors hover:bg-white/20 focus-visible:outline-white disabled:cursor-wait"
        >
          <svg aria-hidden="true" class="size-4" :class="{ 'motion-safe:animate-spin': pending }" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
            <path d="M20 7v5h-5M4 17v-5h5" /><path d="M6 7a7 7 0 0 1 12-1l2 4M4 14l2 4a7 7 0 0 0 12-1" />
          </svg>
          {{ pending ? 'Refreshing…' : 'Refresh' }}
        </button>
      </header>

      <div class="relative -mt-7 px-3 sm:-mt-10 sm:px-6">
        <p v-if="error" role="alert" class="rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm font-medium text-red-800">
          Could not load the overview. Use Refresh to try again.
        </p>
        <div v-else-if="!data" role="status" class="grid gap-3 sm:grid-cols-3">
          <span class="sr-only">Loading overview…</span>
          <div v-for="card in 3" :key="card" aria-hidden="true" class="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div class="h-3 w-24 rounded-full bg-slate-100"></div>
            <div class="h-9 w-16 rounded-lg bg-slate-100"></div>
          </div>
        </div>
        <dl v-else class="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
          <div v-for="(metric, index) in metrics" :key="metric.label"
            class="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5"
            :class="{ 'col-span-2 sm:col-span-1': index === metrics.length - 1 }"
          >
            <dt class="flex items-center gap-2 text-sm font-medium leading-snug text-slate-600">
              <span aria-hidden="true" class="size-2 shrink-0 rounded-full" :class="metric.marker"></span>
              {{ metric.label }}
            </dt>
            <dd class="mt-2 text-3xl font-semibold tracking-tight text-brand-blue tabular-nums sm:text-4xl">{{ formatCount(metric.value) }}</dd>
          </div>
        </dl>
      </div>
    </div>

    <template v-if="data && !error">
      <section aria-labelledby="event-status-title" class="rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
        <h2 id="event-status-title" class="text-lg font-semibold tracking-tight text-brand-blue">Events by status</h2>

        <template v-if="classifiedEvents">
          <div aria-hidden="true" class="mt-4 flex h-3 overflow-hidden rounded-full bg-slate-100">
            <div
              v-for="status in eventStatusSummary"
              :key="status.key"
              :class="status.marker"
              :style="{ width: (status.count / classifiedEvents) * 100 + '%' }"
            ></div>
          </div>
          <dl class="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-4">
            <div v-for="status in eventStatusSummary" :key="status.key" class="flex items-center gap-2 text-sm">
              <dt class="flex items-center gap-2 text-slate-600">
                <span aria-hidden="true" class="size-2 shrink-0 rounded-full" :class="status.marker"></span>
                {{ status.label }}
              </dt>
              <dd class="font-semibold text-slate-900 tabular-nums">{{ formatCount(status.count) }}</dd>
            </div>
          </dl>
        </template>
        <p v-else class="mt-3 text-sm text-slate-600">No events to show yet.</p>
      </section>

      <div class="grid items-start gap-5 xl:grid-cols-2">
        <section v-for="group in activityGroups" :key="group.path" :aria-labelledby="group.id" class="min-w-0 rounded-2xl border border-slate-200 bg-white shadow-sm">
          <header class="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-5 py-4 sm:px-6">
            <h2 :id="group.id" class="text-lg font-semibold tracking-tight text-brand-blue">{{ group.title }}</h2>
            <NuxtLink :to="group.path" class="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue hover:underline">
              {{ group.linkLabel }} <span aria-hidden="true">→</span>
            </NuxtLink>
          </header>
          <ul v-if="group.rows.length" class="divide-y divide-slate-100 border-t border-slate-100">
            <li v-for="row in group.rows" :key="row.id">
              <NuxtLink :to="group.path + '/' + row.id" class="flex flex-wrap items-center gap-x-3 gap-y-2 px-5 py-4 motion-safe:transition-colors hover:bg-slate-50 sm:flex-nowrap sm:px-6">
                <span class="grid size-10 shrink-0 place-items-center overflow-hidden rounded-xl bg-blue-50 text-sm font-semibold text-brand-blue">
                  <img v-if="row.image && !failedImages.has(row.image)" :src="row.image" alt="" width="40" height="40" loading="lazy" class="size-full object-cover" @error="failedImages.add(row.image)">
                  <span v-else aria-hidden="true">{{ row.initials }}</span>
                </span>
                <span class="min-w-[8rem] flex-1">
                  <span class="block [overflow-wrap:anywhere] text-sm font-semibold text-slate-900">{{ row.title }}</span>
                  <span v-if="row.details" class="mt-0.5 block truncate text-sm text-slate-600">{{ row.details }}</span>
                </span>
                <span class="ml-auto shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold" :class="row.badgeClass">{{ row.badge }}</span>
              </NuxtLink>
            </li>
          </ul>
          <p v-else class="border-t border-slate-100 px-5 py-6 text-sm text-slate-600 sm:px-6">{{ group.emptyMessage }}</p>
        </section>
      </div>
    </template>
  </section>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin' })
useHead({ title: 'Admin overview | EventHub' })

const eventStatuses = [
  { key: 'upcoming', label: 'Upcoming', marker: 'bg-blue-600', badge: 'bg-blue-50 text-blue-800' },
  { key: 'ongoing', label: 'Ongoing', marker: 'bg-emerald-600', badge: 'bg-emerald-50 text-emerald-800' },
  { key: 'past', label: 'Past', marker: 'bg-slate-500', badge: 'bg-slate-100 text-slate-700' },
  { key: 'undated', label: 'Undated', marker: 'bg-amber-500', badge: 'bg-amber-50 text-amber-800' },
] as const

type EventStatus = typeof eventStatuses[number]['key']

interface DashboardData {
  totalEvents: number
  totalUsers: number
  eventsByStatus: Record<EventStatus, { id: string }[]>
  events: {
    id: string
    title: string
    status: EventStatus
    startDate: string | null
    category?: { name: string }
    images?: { url: string; isFeatured?: boolean }[]
  }[]
  users: {
    id: string
    name: string
    email: string
    role: 'ADMIN' | 'OWNER' | 'USER'
    avatarUrl: string | null
  }[]
}

const roleLabels = { ADMIN: 'Administrator', OWNER: 'Owner', USER: 'Member' }
const failedImages = reactive(new Set<string>())
const { $authFetch, resolveMediaUrl } = useApi()
const { data, error, pending, refresh } = useAsyncData(
  'admin-overview',
  (_, { signal }) => $authFetch<DashboardData>('/admin/dashboard', { signal }),
  { lazy: true },
)

const numberFormat = new Intl.NumberFormat()
const dateFormat = new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
const formatCount = (value: number) => numberFormat.format(value)
const formatDate = (value: string | null) => {
  if (!value) return ''
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? '' : dateFormat.format(date)
}
const getInitials = (value: string, limit: number) => value.trim().split(/\s+/).slice(0, limit)
  .map((word) => Array.from(word)[0] || '').join('').toUpperCase()

const metrics = computed(() => [
  { label: 'Total events', value: data.value?.totalEvents ?? 0, marker: 'bg-brand-blue' },
  { label: 'Upcoming events', value: data.value?.eventsByStatus.upcoming.length ?? 0, marker: 'bg-blue-600' },
  { label: 'Members', value: data.value?.totalUsers ?? 0, marker: 'bg-emerald-600' },
])

const eventStatusSummary = computed(() => eventStatuses.map((status) => ({
  ...status,
  count: data.value?.eventsByStatus[status.key].length ?? 0,
})))
const classifiedEvents = computed(() => eventStatusSummary.value.reduce((total, status) => total + status.count, 0))

const activityGroups = computed(() => [
  {
    id: 'recent-events',
    title: 'Recent events',
    path: '/admin/events',
    linkLabel: 'All events',
    emptyMessage: 'No events have been created yet.',
    rows: (data.value?.events ?? []).slice(0, 4).map((event) => {
      const image = event.images?.find((item) => item.isFeatured) ?? event.images?.[0]
      const status = eventStatuses.find((item) => item.key === event.status)
      return {
        id: event.id,
        title: event.title,
        details: [event.category?.name, formatDate(event.startDate)].filter(Boolean).join(' · '),
        image: resolveMediaUrl(image?.url),
        initials: getInitials(event.title, 1),
        badge: status?.label ?? 'Undated',
        badgeClass: status?.badge ?? 'bg-amber-50 text-amber-800',
      }
    }),
  },
  {
    id: 'recent-members',
    title: 'Recent members',
    path: '/admin/users',
    linkLabel: 'All members',
    emptyMessage: 'No members have joined yet.',
    rows: (data.value?.users ?? []).slice(0, 4).map((member) => ({
      id: member.id,
      title: member.name,
      details: member.email,
      image: resolveMediaUrl(member.avatarUrl),
      initials: getInitials(member.name, 2),
      badge: roleLabels[member.role],
      badgeClass: member.role === 'ADMIN' ? 'bg-blue-50 text-blue-800' : 'bg-slate-100 text-slate-700',
    })),
  },
])
</script>

<style scoped>
.overview-banner {
  background-image: radial-gradient(ellipse at top right, #28749a, transparent 68%);
}

.overview-banner::before {
  position: absolute;
  z-index: -1;
  inset: 0;
  background-image:
    linear-gradient(rgb(255 255 255 / 7%) 1px, transparent 1px),
    linear-gradient(90deg, rgb(255 255 255 / 7%) 1px, transparent 1px);
  background-size: 36px 36px;
  mask-image: linear-gradient(105deg, transparent 35%, black);
  content: '';
  pointer-events: none;
}
</style>
