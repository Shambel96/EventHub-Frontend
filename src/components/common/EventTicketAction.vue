<template>
  <div class="space-y-3 text-sm">
    <p v-if="auth.isAuthenticated && pending" role="status" class="text-slate-600">Checking your ticket…</p>
    <NuxtLink v-else-if="data?.ticket" to="/dashboard" class="block rounded-xl bg-brand-yellow px-4 py-3 font-semibold text-brand-blue hover:bg-yellow-300">
      View my ticket
    </NuxtLink>
    <button v-else-if="error" type="button" class="rounded-lg border border-slate-300 px-3 py-2 text-brand-blue" @click="refresh()">Retry ticket lookup</button>
    <p v-else-if="event.isPaid" class="text-slate-600">Online checkout is unavailable for paid events.</p>
    <p v-else-if="eventStatus === 'undated' || eventStatus === 'passed'" class="text-slate-600">Registration is closed.</p>
    <NuxtLink v-else-if="!auth.isAuthenticated" :to="{ path: '/auth/login', query: { redirect: route.fullPath } }" class="block rounded-xl bg-brand-yellow px-4 py-3 font-semibold text-brand-blue hover:bg-yellow-300">
      Sign in to reserve a ticket
    </NuxtLink>
    <button v-else type="button" :disabled="saving" class="w-full rounded-xl bg-brand-yellow px-4 py-3 font-semibold text-brand-blue hover:bg-yellow-300 disabled:opacity-60" @click="reserve">
      {{ saving ? 'Reserving…' : 'Get free ticket' }}
    </button>
    <p v-if="reserveError" role="alert" class="text-red-700">{{ reserveError }}</p>
  </div>
</template>

<script setup lang="ts">
import type { Event } from '../../types/event'
import type { EventTicket } from '../../types/ticket'
import { getEventStatus } from '../../utils/eventSchedule'

const props = defineProps<{ event: Event }>()
const auth = useAuthStore()
const route = useRoute()
const { $authFetch } = useApi()
const endpoint = computed(() => '/events/' + encodeURIComponent(props.event.id) + '/ticket')
const eventStatus = computed(() => getEventStatus(props.event, Date.now()))
const saving = ref(false)
const reserveError = ref('')
const { data, pending, error, refresh } = useAsyncData(
  () => 'event-ticket-' + props.event.id,
  async (_, { signal }) => ({
    ticket: auth.token ? await $authFetch<EventTicket | null>(endpoint.value, { signal }) : null,
  }),
  { server: false, lazy: true, watch: [() => auth.token] },
)

async function reserve() {
  if (saving.value || !auth.token) return
  const token = auth.token
  saving.value = true
  reserveError.value = ''
  try {
    const ticket = await $authFetch<EventTicket>(endpoint.value, { method: 'POST' })
    if (token === auth.token) data.value = { ticket }
  } catch (failure) {
    const message = (failure as { data?: { message?: unknown } }).data?.message
    reserveError.value = typeof message === 'string' ? message : 'Could not reserve a ticket. Try again.'
  } finally {
    saving.value = false
  }
}
</script>
