<template>
  <aside class="bg-brand-blue p-4 text-white lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-60 lg:shrink-0 lg:flex-col lg:border-r lg:p-5">
    <div class="flex items-center justify-between gap-4 lg:mb-6">
      <NuxtLink to="/admin" class="flex items-center gap-2.5 text-lg font-semibold tracking-tight">
        <span aria-hidden="true" class="grid size-8 place-items-center rounded-lg bg-brand-yellow font-black text-brand-blue">E</span>
        EventHub <span class="border-l border-white/30 pl-2.5 text-sm font-normal text-slate-200">Admin</span>
      </NuxtLink>
      <SignOutButton dark class="lg:hidden" />
    </div>
    <nav aria-label="Administration" class="mt-3 flex flex-wrap gap-1 border-t border-white/15 pt-3 lg:mt-0 lg:flex-col lg:pt-5">
      <NuxtLink v-for="item in items" :key="item.path" :to="item.path"
        class="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium motion-safe:transition-colors"
        :class="active(item.path) ? 'bg-white/15 text-white' : 'text-slate-200 hover:bg-white/10 hover:text-white'">
        <span aria-hidden="true" class="hidden size-1.5 rounded-full lg:block" :class="active(item.path) ? 'bg-brand-yellow' : 'bg-white/30'"></span>
        {{ item.name }}
      </NuxtLink>
    </nav>
    <div class="mt-auto hidden border-t border-white/15 pt-4 lg:block">
      <p class="truncate text-sm font-semibold">{{ auth.user?.name }}</p>
      <SignOutButton dark class="mt-3 w-full" />
    </div>
  </aside>
</template>
<script setup>
import SignOutButton from './common/SignOutButton.vue'
const route = useRoute()
const auth = useAuthStore()
const items = [
  { path: '/admin', name: 'Overview' }, { path: '/admin/events', name: 'Events' },
  { path: '/admin/users', name: 'Members' }, { path: '/admin/profile', name: 'My profile' },
]
const active = path => route.path === path || (path !== '/admin' && route.path.startsWith(path + '/'))
</script>
