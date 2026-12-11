<template>
  <section aria-labelledby="member-dashboard" class="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6 sm:py-12">
    <header class="flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-brand-blue bg-[radial-gradient(ellipse_at_top_right,#28749a,transparent_72%)] p-6 text-white sm:p-9">
      <div class="min-w-0">
        <h1 id="member-dashboard" class="text-3xl font-semibold tracking-tight sm:text-4xl">My dashboard</h1>
        <p v-if="auth.user?.name" class="mt-2 [overflow-wrap:anywhere] text-blue-100">Welcome back, {{ auth.user.name }}.</p>
      </div>
      <NuxtLink to="/events" class="rounded-xl bg-brand-yellow px-4 py-2.5 text-sm font-semibold text-brand-blue hover:bg-yellow-300">Discover events</NuxtLink>
    </header>

    <p v-if="status === 'pending' || status === 'idle'" role="status" class="p-5 text-sm text-slate-600">Loading your tickets…</p>
    <div v-else-if="error" role="alert" class="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-800">
      <p>Could not load your tickets.</p>
      <button type="button" class="rounded-lg border border-red-300 px-3 py-2 font-semibold hover:bg-red-100" @click="refresh()">Try again</button>
    </div>
    <template v-else>
      <section v-for="group in groups" :key="group.status" :aria-labelledby="'ticket-section-' + group.status" class="rounded-2xl border border-slate-200 bg-white shadow-sm">
        <h2 :id="'ticket-section-' + group.status" class="px-5 py-4 text-lg font-semibold tracking-tight text-brand-blue">
          {{ group.label }}
        </h2>
        <ul v-if="group.tickets.length" class="divide-y divide-slate-100 border-t border-slate-100">
          <li v-for="ticket in group.tickets" :key="ticket.code" class="space-y-3 px-5 py-4">
            <div class="flex flex-wrap items-start justify-between gap-3">
              <div class="min-w-0">
                <NuxtLink :to="'/events/' + ticket.event.id" class="[overflow-wrap:anywhere] font-semibold text-brand-blue hover:underline">
                  {{ ticket.event.title }}
                </NuxtLink>
                <p class="mt-1 text-sm text-slate-600">{{ formatEventStart(ticket.event.startDate) }}</p>
                <p v-if="ticket.event.location" class="mt-0.5 [overflow-wrap:anywhere] text-sm text-slate-600">{{ ticket.event.location }}</p>
              </div>
              <span v-if="ticket.checkedInAt" class="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">Attended</span>
              <span v-else-if="group.status === 'past'" class="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">Attendance unconfirmed</span>
              <span v-else class="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-800">Ticket reserved</span>
            </div>
            <div v-if="group.status !== 'past'" class="rounded-xl bg-slate-50 px-3 py-2">
              <span class="block text-xs font-medium text-slate-600">Ticket code</span>
              <code class="select-all [overflow-wrap:anywhere] text-sm text-brand-blue">{{ ticket.code }}</code>
            </div>
          </li>
        </ul>
        <p v-else class="border-t border-slate-100 px-5 py-5 text-sm text-slate-600">{{ group.empty }}</p>
      </section>
    </template>
  </section>
</template>

<script setup lang="ts">
import type { DashboardTicket } from '../types/ticket'
import { formatEventStart } from '../utils/eventSchedule'

definePageMeta({ middleware: 'auth' })
useHead({ title: 'My dashboard | EventHub', meta: [{ name: 'robots', content: 'noindex, nofollow' }] })

const auth = useAuthStore()
const { $authFetch } = useApi()
const { data, status, error, refresh } = useAsyncData(
  'member-dashboard-tickets',
  (_, { signal }) => $authFetch<DashboardTicket[]>('/events/tickets', { signal }),
  { lazy: true },
)

const sections = [
  { status: 'ongoing', label: 'Ongoing events', empty: 'You have no tickets for ongoing events.' },
  { status: 'upcoming', label: 'Upcoming events', empty: 'You have no upcoming reservations.' },
  { status: 'undated', label: 'Events awaiting a date', empty: '' },
  { status: 'past', label: 'Past events', empty: 'You have no past events yet.' },
] as const

const groups = computed(() => sections.map(section => ({
  ...section,
  tickets: (data.value ?? []).filter(ticket => ticket.status === section.status),
})).filter(group => group.status !== 'undated' || group.tickets.length))
</script>
