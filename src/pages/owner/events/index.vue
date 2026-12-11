<template>
  <section aria-labelledby="my-events-title" class="space-y-6">
    <header class="flex flex-wrap items-center justify-between gap-4">
      <h1 id="my-events-title" class="text-3xl font-semibold tracking-tight text-brand-blue sm:text-4xl">My events</h1>
      <NuxtLink to="/events/create" class="rounded-xl bg-brand-yellow px-4 py-2.5 text-sm font-semibold text-brand-blue shadow-sm hover:bg-yellow-300">
        Create event
      </NuxtLink>
    </header>

    <p v-if="status === 'pending' || status === 'idle'" role="status" class="rounded-2xl border border-slate-200 bg-white px-5 py-6 text-sm text-slate-600">
      Loading your events…
    </p>
    <div v-else-if="error" role="alert" class="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-800">
      <p>Could not load your events.</p>
      <button type="button" class="rounded-lg border border-red-300 px-3 py-2 font-semibold hover:bg-red-100" @click="refresh()">Try again</button>
    </div>

    <template v-else>
      <div class="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
        <label for="owner-event-search" class="sr-only">Search your events</label>
        <input id="owner-event-search" v-model.trim="search" type="search" placeholder="Search by title, category, or location"
          class="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-500 focus-visible:outline-2 focus-visible:outline-brand-blue sm:max-w-sm"
        >
        <div role="group" aria-label="Filter events by status" class="flex flex-wrap gap-2">
          <button
            v-for="filter in filters"
            :key="filter.id"
            type="button"
            :aria-pressed="activeFilter === filter.id"
            class="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium motion-safe:transition-colors"
            :class="activeFilter === filter.id ? 'bg-brand-blue text-white' : 'bg-slate-100 text-slate-700 hover:bg-blue-50 hover:text-brand-blue'"
            @click="activeFilter = filter.id"
          >
            {{ filter.label }}
            <span class="text-xs tabular-nums" :class="activeFilter === filter.id ? 'text-blue-100' : 'text-slate-600'">{{ filter.count }}</span>
          </button>
        </div>
      </div>

      <div v-if="visibleEvents.length" class="grid gap-4 xl:grid-cols-2">
        <article v-for="{ event, status: eventStatus } in visibleEvents" :key="event.id" class="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div class="p-5">
            <div class="flex flex-wrap items-start gap-x-3 gap-y-2">
              <div class="grid size-12 shrink-0 place-items-center overflow-hidden rounded-xl bg-blue-50 text-lg font-semibold text-brand-blue">
                <img v-if="event.featuredImage && !failedImages.has(event.featuredImage)" :src="event.featuredImage" alt="" width="48" height="48"
                  loading="lazy" class="size-full object-cover" @error="failedImages.add(event.featuredImage)"
                >
                <span v-else aria-hidden="true">{{ event.title.charAt(0).toUpperCase() }}</span>
              </div>
              <div class="min-w-0 flex-1">
                <h2 class="[overflow-wrap:anywhere] text-base font-semibold text-slate-900">{{ event.title }}</h2>
                <p v-if="event.category?.name" class="mt-0.5 text-sm text-slate-600">{{ event.category.name }}</p>
              </div>
              <span class="shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold" :class="eventStatuses[eventStatus].badge">
                {{ eventStatuses[eventStatus].label }}
              </span>
            </div>
            <dl class="mt-4 grid grid-cols-[minmax(0,1fr)_auto] gap-3 text-sm">
              <div>
                <dt class="text-slate-600">Starts</dt>
                <dd class="mt-1 font-medium text-slate-900">{{ formatEventStart(event.startDate) }}</dd>
              </div>
              <div>
                <dt class="text-slate-600">Ticket price</dt>
                <dd class="mt-1 font-medium text-slate-900">{{ formatPrice(event) }}</dd>
              </div>
              <div v-if="event.location" class="col-span-2">
                <dt class="text-slate-600">Location</dt>
                <dd class="mt-1 [overflow-wrap:anywhere] font-medium text-slate-900">{{ event.location }}</dd>
              </div>
            </dl>
          </div>
          <footer class="flex flex-wrap items-center gap-2 border-t border-slate-100 bg-slate-50/60 px-5 py-3">
            <NuxtLink :to="'/events/' + event.id" class="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-brand-blue hover:bg-slate-50">View event</NuxtLink>
            <button type="button" class="rounded-lg bg-brand-blue px-3 py-2 text-sm font-semibold text-white hover:bg-blue-900" aria-haspopup="dialog" @click="selectedEvent = event">
              Modify event
            </button>
          </footer>
          <EventCheckIn v-if="eventStatus === 'ongoing'" :event-id="event.id" />
        </article>
      </div>
      <p v-else class="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-10 text-center text-sm text-slate-600">
        {{ events.length ? 'No events match your filters.' : 'You haven’t created any events yet.' }}
      </p>
    </template>

    <EditEventModal :is-open="!!selectedEvent" :event="selectedEvent" @close="selectedEvent = null" @updated="applyUpdate" />
  </section>
</template>

<script setup lang="ts">
import EditEventModal from '../../../components/common/EditEventModal.vue'
import EventCheckIn from '../../../components/common/EventCheckIn.vue'
import type { Event } from '../../../types/event'
import { eventStatuses, formatEventStart, getEventStatus, type EventStatus } from '../../../utils/eventSchedule'

definePageMeta({ layout: 'owner', middleware: 'owner' })
useHead({ title: 'My events | EventHub Owner' })

const eventsStore = useEventsStore()
const toast = useToast()
const { data, error, status, refresh } = useAsyncData(
  'owner-events',
  (_, { signal }) => eventsStore.fetchMyEvents(signal),
  { lazy: true },
)

const selectedEvent = ref<Event | null>(null)
const activeFilter = ref<'all' | EventStatus>('all')
const search = ref('')
const failedImages = reactive(new Set<string>())
const priceFormat = new Intl.NumberFormat(undefined, { style: 'currency', currency: 'USD' })

function formatPrice(event: Event) {
  if (!event.isPaid) return 'Free'
  return event.price != null && Number.isFinite(event.price) ? priceFormat.format(event.price) : 'Price unavailable'
}

const events = computed(() => {
  const now = Date.now()
  return (data.value ?? []).map(event => ({ event, status: getEventStatus(event, now) }))
})

const filters = computed(() => {
  const counts: Record<EventStatus, number> = { planned: 0, ongoing: 0, passed: 0, undated: 0 }
  for (const row of events.value) counts[row.status]++
  return [
    { id: 'all' as const, label: 'All', count: events.value.length },
    ...(Object.keys(eventStatuses) as EventStatus[]).map(id => ({ id, label: eventStatuses[id].label, count: counts[id] })),
  ]
})

const visibleEvents = computed(() => {
  const query = search.value.toLowerCase()
  return events.value.filter(({ event, status }) =>
    (activeFilter.value === 'all' || activeFilter.value === status)
    && [event.title, event.location, event.category?.name].some(value => value?.toLowerCase().includes(query)),
  )
})

function applyUpdate(updated: Event) {
  data.value = data.value?.map(event => event.id === updated.id ? updated : event)
  toast.success('Event saved.')
}
</script>
