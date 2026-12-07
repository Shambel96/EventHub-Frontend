<template>
  <section class="space-y-6">
    <header class="flex flex-wrap items-center justify-between gap-3">
      <h1 class="text-3xl font-semibold tracking-tight text-brand-blue">Admin overview</h1>
      <button type="button" :disabled="pending" :aria-busy="pending" @click="refresh()"
        class="inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-3.5 text-sm font-semibold text-brand-blue shadow-sm hover:border-brand-blue/40 hover:bg-slate-50 active:bg-slate-100 disabled:cursor-wait motion-safe:transition-colors">
        <svg aria-hidden="true" class="size-4" :class="{ 'motion-safe:animate-spin': pending }" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
          <path d="M20 7v5h-5M4 17v-5h5" /><path d="M6 7a7 7 0 0 1 12-1l2 4M4 14l2 4a7 7 0 0 0 12-1" />
        </svg>
        {{ pending ? 'Refreshing…' : 'Refresh' }}
      </button>
    </header>
    <p v-if="error" role="alert">Could not load the overview. Use Refresh to try again.</p>
    <p v-else-if="!data" role="status">Loading overview…</p>
    <template v-else>
      <div class="grid overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm sm:grid-cols-3">
        <div v-for="[label, value] in metrics" :key="label" class="border-b border-slate-100 px-6 py-5 last:border-0 sm:border-r sm:border-b-0 sm:p-7">
          <p class="text-sm font-medium text-slate-600">{{ label }}</p><p class="mt-2 text-4xl font-semibold tracking-tight tabular-nums text-brand-blue">{{ value }}</p>
        </div>
      </div>
      <div class="grid gap-5 xl:grid-cols-2">
        <section v-for="group in groups" :key="group.path" class="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <header class="flex items-center justify-between gap-4 px-5 py-4"><h2 class="text-lg font-semibold tracking-tight text-brand-blue">{{ group.title }}</h2><NuxtLink :to="group.path" class="text-sm font-medium text-brand-blue hover:underline">View all</NuxtLink></header>
          <NuxtLink v-for="row in group.rows.slice(0,4)" :key="row.id" :to="group.path + '/' + row.id" class="flex items-center justify-between gap-3 border-t border-slate-100 px-5 py-4 text-sm hover:bg-slate-50 motion-safe:transition-colors">
            <span class="min-w-0 break-words font-medium text-slate-800">{{ row.title || row.name }}</span><span class="shrink-0 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium capitalize text-slate-600">{{ row.status || row.role.toLowerCase() }}</span>
          </NuxtLink>
          <p v-if="!group.rows.length" class="px-5 pb-5 text-sm text-gray-500">No records yet.</p>
        </section>
      </div>
    </template>
  </section>
</template>
<script setup>
definePageMeta({ layout: 'admin', middleware: 'admin' })
const { $authFetch } = useApi()
const { data, error, pending, refresh } = await useAsyncData('admin-overview', () => $authFetch('/admin/dashboard'))
const metrics = computed(() => [['Total events', data.value.totalEvents], ['Members', data.value.totalUsers], ['Upcoming events', data.value.eventsByStatus.upcoming.length]])
const groups = computed(() => [
  { title: 'Recent events', path: '/admin/events', rows: data.value.events },
  { title: 'Recent members', path: '/admin/users', rows: data.value.users },
])
</script>
