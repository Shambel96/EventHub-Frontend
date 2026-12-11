<template>
  <details class="border-t border-slate-100 px-5 py-3">
    <summary class="cursor-pointer text-sm font-semibold text-brand-blue">Check in a ticket</summary>
    <form class="mt-3 space-y-2" @submit.prevent="checkIn">
      <label :for="inputId" class="block text-sm font-medium text-slate-700">Ticket code</label>
      <div class="flex flex-wrap items-center gap-2">
        <input :id="inputId" v-model.trim="code" required autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="36"
          class="min-w-0 flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
        >
        <button type="submit" :disabled="saving" class="rounded-lg bg-brand-blue px-3 py-2 text-sm font-semibold text-white disabled:opacity-60">
          {{ saving ? 'Checking…' : 'Check in' }}
        </button>
      </div>
      <p v-if="errorMessage" role="alert" class="text-sm text-red-700">{{ errorMessage }}</p>
      <p v-if="successMessage" role="status" class="text-sm text-emerald-800">{{ successMessage }}</p>
    </form>
  </details>
</template>

<script setup lang="ts">
const props = defineProps<{ eventId: string }>()
const { $authFetch } = useApi()
const inputId = useId()
const code = ref('')
const saving = ref(false)
const errorMessage = ref('')
const successMessage = ref('')

async function checkIn() {
  if (!code.value || saving.value) return
  saving.value = true
  errorMessage.value = ''
  successMessage.value = ''
  try {
    const ticket = await $authFetch<{ alreadyCheckedIn: boolean; user: { name: string } }>(
      '/events/' + encodeURIComponent(props.eventId) + '/tickets/check-in',
      { method: 'POST', body: { code: code.value } },
    )
    successMessage.value = ticket.alreadyCheckedIn
      ? ticket.user.name + ' already checked in with this ticket.'
      : ticket.user.name + ' is checked in.'
    code.value = ''
  } catch (failure) {
    const message = (failure as { data?: { message?: unknown } }).data?.message
    errorMessage.value = typeof message === 'string' ? message : 'Could not check in this ticket. Verify the code and try again.'
  } finally {
    saving.value = false
  }
}
</script>
