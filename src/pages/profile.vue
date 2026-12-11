<template>
  <div class="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
    <p v-if="pending" role="status" class="text-sm text-slate-600">Loading your profile…</p>
    <div v-else-if="error || !profile" role="alert" class="flex flex-wrap items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
      <p>Could not load your profile.</p>
      <button type="button" class="rounded-lg border border-red-300 px-3 py-2 font-semibold hover:bg-red-100" @click="refresh()">Try again</button>
    </div>
    <AccountProfile v-else />
  </div>
</template>

<script setup lang="ts">
import AccountProfile from '../components/common/AccountProfile.vue'

definePageMeta({ middleware: 'auth' })
useHead({ title: 'My profile | EventHub' })

const auth = useAuthStore()
const { data: profile, pending, error, refresh } = useAsyncData(
  'member-profile',
  async () => await auth.fetchProfile() ?? null,
  { lazy: true },
)
</script>
