<template>
  <section aria-labelledby="owner-overview-title" class="space-y-6">
    <div>
      <header class="flex flex-wrap items-start justify-between gap-4 rounded-3xl bg-brand-blue bg-[radial-gradient(ellipse_at_top_right,#28749a,transparent_72%)] px-5 pb-14 pt-7 text-white sm:px-8 sm:pb-19 sm:pt-9">
        <div class="min-w-0">
          <h1 id="owner-overview-title" class="text-3xl font-semibold tracking-tight sm:text-4xl">Owner overview</h1>
          <p v-if="auth.user?.name" class="mt-2 [overflow-wrap:anywhere] text-sm text-blue-100 sm:text-base">
            Welcome back, {{ auth.user.name }}.
          </p>
        </div>
        <NuxtLink to="/events/create" class="rounded-xl bg-brand-yellow px-4 py-2.5 text-sm font-semibold text-brand-blue shadow-sm hover:bg-yellow-300">
          Create event
        </NuxtLink>
      </header>

      <div class="relative -mt-7 px-3 sm:-mt-9 sm:px-6">
        <div v-if="status === 'pending' || status === 'idle'" role="status" class="rounded-2xl border border-slate-200 bg-white px-5 py-5 text-sm text-slate-600 shadow-sm">
          Loading your overview…
        </div>
        <div v-else-if="error" role="alert" class="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-800">
          <p>Could not load your events.</p>
          <button type="button" class="rounded-lg border border-red-300 px-3 py-2 font-semibold hover:bg-red-100" @click="refresh()">Try again</button>
        </div>
        <dl v-else class="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
          <div v-for="metric in metrics" :key="metric.label"
            class="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm first:col-span-2 sm:p-5 sm:first:col-span-1"
          >
            <dt class="flex items-center gap-2 text-sm font-medium text-slate-600">
              <span aria-hidden="true" class="size-2 shrink-0 rounded-full" :class="metric.marker"></span>
              {{ metric.label }}
            </dt>
            <dd class="mt-2 text-3xl font-semibold tracking-tight text-brand-blue tabular-nums sm:text-4xl">{{ numberFormat.format(metric.value) }}</dd>
          </div>
        </dl>
      </div>
    </div>

    <section v-if="status === 'success'" aria-labelledby="owner-recent-events" class="min-w-0 rounded-2xl border border-slate-200 bg-white shadow-sm">
      <header class="flex flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-6">
        <h2 id="owner-recent-events" class="text-lg font-semibold tracking-tight text-brand-blue">Recently created events</h2>
        <NuxtLink to="/owner/events" class="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue hover:underline">
          Manage events <span aria-hidden="true">→</span>
        </NuxtLink>
      </header>
      <ul v-if="recentEvents.length" class="divide-y divide-slate-100 border-t border-slate-100">
        <li v-for="{ event, eventStatus } in recentEvents" :key="event.id">
          <NuxtLink :to="'/events/' + event.id" class="flex flex-wrap items-center gap-3 px-5 py-4 motion-safe:transition-colors hover:bg-slate-50 sm:flex-nowrap sm:px-6">
            <span class="grid size-10 shrink-0 place-items-center overflow-hidden rounded-xl bg-blue-50 text-sm font-semibold text-brand-blue">
              <img v-if="event.featuredImage && !failedImages.has(event.featuredImage)" :src="event.featuredImage" alt="" width="40" height="40"
                loading="lazy" class="size-full object-cover" @error="failedImages.add(event.featuredImage)"
              >
              <span v-else aria-hidden="true">{{ event.title.charAt(0).toUpperCase() }}</span>
            </span>
            <span class="min-w-[8rem] flex-1">
              <span class="block [overflow-wrap:anywhere] text-sm font-semibold text-slate-900">{{ event.title }}</span>
              <span class="mt-0.5 block text-sm text-slate-600">{{ formatEventStart(event.startDate) }}</span>
            </span>
            <span class="ml-auto shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold" :class="eventStatuses[eventStatus].badge">{{ eventStatuses[eventStatus].label }}</span>
          </NuxtLink>
        </li>
      </ul>
      <p v-else class="border-t border-slate-100 px-5 py-6 text-sm text-slate-600 sm:px-6">You haven’t created any events yet.</p>
    </section>
  </section>
</template>

<script setup lang="ts">
import { eventStatuses, formatEventStart, getEventStatus } from '../../utils/eventSchedule'

definePageMeta({ layout: 'owner', middleware: 'owner' })
useHead({ title: 'Overview | EventHub Owner' })

const auth = useAuthStore()
const eventsStore = useEventsStore()
const { data, error, status, refresh } = useAsyncData(
  'owner-overview-events',
  (_, { signal }) => eventsStore.fetchMyEvents(signal),
  { lazy: true },
)

const failedImages = reactive(new Set<string>())
const numberFormat = new Intl.NumberFormat()

const events = computed(() => {
  const now = Date.now()
  return (data.value ?? []).map(event => ({ event, eventStatus: getEventStatus(event, now) }))
})

const metrics = computed(() => [
  { label: 'My events', value: events.value.length, marker: 'bg-brand-blue' },
  { label: 'Upcoming', value: events.value.filter(row => row.eventStatus === 'planned').length, marker: 'bg-blue-600' },
  { label: 'Ongoing', value: events.value.filter(row => row.eventStatus === 'ongoing').length, marker: 'bg-emerald-600' },
])

const recentEvents = computed(() => events.value.slice(0, 4))
</script>
