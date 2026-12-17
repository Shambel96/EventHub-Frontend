<template>
  <div
    class="min-h-screen bg-[#f8fafc] font-sans text-brand-blue selection:bg-brand-yellow/30 relative"
  >
    <header class="flex flex-wrap items-center justify-between gap-3 bg-brand-blue px-6 py-3 text-white lg:hidden">
      <NuxtLink to="/owner" class="text-sm font-semibold">Owner dashboard</NuxtLink>
      <SignOutButton dark />
    </header>

    <!-- Main Content Area -->
    <main
      class="flex-1 lg:mr-80 min-h-screen p-6 lg:p-12 overflow-y-auto transition-all duration-300"
    >
      <div class="max-w-6xl mx-auto pb-20">
        <slot />
      </div>
    </main>

    <!-- Right Sidebar (Owner Navigation) -->
    <aside
      class="hidden lg:flex w-80 h-screen overflow-y-auto bg-white border-l border-gray-100 flex-col fixed right-0 top-0 z-50 shadow-2xl shadow-brand-blue/5"
    >
      <!-- Profile Header -->
      <ClientOnly>
        <div v-if="authStore.user" class="flex flex-col items-center border-b border-gray-50 p-10 text-center">
          <NuxtLink to="/owner/profile" aria-label="My profile"
            class="mb-4 grid size-24 place-items-center overflow-hidden rounded-3xl bg-brand-yellow text-2xl font-semibold shadow-xl ring-4 ring-brand-yellow/10 motion-safe:transition-shadow hover:ring-brand-yellow/30"
          >
            <img
              v-if="authStore.user.avatar && failedAvatar !== authStore.user.avatar"
              :key="authStore.user.avatar"
              :src="authStore.user.avatar"
              alt=""
              class="size-full object-cover"
              @error="failedAvatar = authStore.user?.avatar || ''"
            />
            <span v-else aria-hidden="true">{{ getProfileInitials(authStore.user.name) }}</span>
          </NuxtLink>
          <h3 class="mb-1 max-w-full [overflow-wrap:anywhere] text-xl font-black leading-tight text-brand-blue">
            {{ authStore.user.name }}
          </h3>
          <p class="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-brand-blue">
            {{ profileRoleLabels[authStore.user.role] }}
          </p>
        </div>
      </ClientOnly>

      <!-- Navigation -->
      <nav class="flex-1 p-8 space-y-2">
        <p
          class="text-[9px] font-black text-gray-300 uppercase tracking-[0.2em] mb-4"
        >
          Management Dashboard
        </p>

        <NuxtLink
          v-for="item in navItems"
          :key="item.path"
          :to="item.path"
          class="flex items-center gap-4 px-6 py-4 rounded-2xl font-bold text-sm transition-all duration-300 group"
          :class="[
            $route.path === item.path
              ? 'bg-brand-blue text-white shadow-lg shadow-brand-blue/20'
              : 'text-gray-400 hover:bg-gray-50 hover:text-brand-blue',
          ]"
        >
          <component
            :is="item.icon"
            class="w-5 h-5 transition-transform group-hover:scale-110"
          />
          {{ item.name }}
        </NuxtLink>
      </nav>

      <!-- Bottom Actions -->
      <div class="shrink-0 p-8 space-y-4">
        <NuxtLink
          to="/events/create"
          class="flex items-center justify-center gap-2 w-full py-4 bg-brand-yellow text-brand-blue rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl shadow-brand-yellow/10 hover:-translate-y-1 active:translate-y-0 transition-all"
        >
          <svg
            class="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M12 4v16m8-8H4"
            />
          </svg>
          Host New Event
        </NuxtLink>
        <SignOutButton class="w-full border border-slate-300 py-3 focus-visible:outline-brand-blue" />
      </div>
    </aside>
  </div>
</template>

<script setup>
import { ref } from "vue";
import SignOutButton from "../components/common/SignOutButton.vue";
import { useAuthStore } from "../stores/auth";
import { getProfileInitials, profileRoleLabels } from "../utils/userProfile";

const authStore = useAuthStore();
const failedAvatar = ref("");

const navItems = [
  {
    name: "Overview",
    path: "/owner",
    icon: {
      template:
        '<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>',
    },
  },
  {
    name: "My Events",
    path: "/owner/events",
    icon: {
      template:
        '<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>',
    },
  },
  {
    name: "My Profile",
    path: "/owner/profile",
    icon: {
      template:
        '<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>',
    },
  },
];
</script>
