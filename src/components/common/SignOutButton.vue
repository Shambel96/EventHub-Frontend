<template>
  <button v-bind="$attrs" type="button" aria-haspopup="dialog" @click="open"
    class="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl px-3.5 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 motion-safe:transition-colors"
    :class="dark ? 'border border-white/30 bg-white/5 text-white hover:bg-white/15 active:bg-white/20' : 'text-slate-700 hover:bg-slate-100 active:bg-slate-200'">
    <svg aria-hidden="true" class="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
      <path d="M10 4H5v16h5m5-12 4 4-4 4m-7-4h11" />
    </svg>
    Sign out
  </button>
  <Teleport to="body">
    <dialog ref="dialog" :aria-labelledby="headingId" :aria-describedby="descriptionId"
      class="fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-sm rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-2xl backdrop:bg-slate-950/45"
      @cancel="onCancel">
      <h2 :id="headingId" class="text-xl font-semibold tracking-tight text-brand-blue">Sign out of EventHub?</h2>
      <p :id="descriptionId" class="mt-2 text-sm leading-relaxed text-slate-600">This will end your current session.</p>
      <p v-if="error" role="alert" class="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-800">{{ error }}</p>
      <div class="mt-6 flex justify-end gap-2">
        <button type="button" autofocus :disabled="busy" @click="dialog?.close()"
          class="min-h-10 rounded-xl border border-slate-300 px-4 text-sm font-medium hover:bg-slate-50 disabled:opacity-50">Cancel</button>
        <button type="button" :disabled="busy" :aria-busy="busy" @click="confirm"
          class="min-h-10 rounded-xl bg-brand-blue px-4 text-sm font-semibold text-white hover:bg-blue-950 disabled:cursor-wait disabled:opacity-75">
          {{ busy ? 'Signing out…' : 'Sign out' }}
        </button>
      </div>
    </dialog>
  </Teleport>
</template>

<script setup lang="ts">
import { useAuthStore } from '../../stores/auth'

defineOptions({ inheritAttrs: false })
const props = withDefaults(defineProps<{ dark?: boolean; redirect?: string }>(), { redirect: '/auth/login' })
const emit = defineEmits(['signed-out'])
const auth = useAuthStore()
const router = useRouter()
const dialog = ref<HTMLDialogElement | null>(null)
const headingId = useId()
const descriptionId = useId()
const busy = ref(false)
const error = ref('')

function open() {
  error.value = ''
  dialog.value?.showModal()
}

function onCancel(event: Event) {
  if (busy.value) event.preventDefault()
}

async function confirm() {
  if (busy.value) return
  busy.value = true
  try {
    await auth.logout()
  } catch {
    error.value = 'Could not confirm sign-out. Check your connection and try again.'
    return
  } finally {
    busy.value = false
  }
  dialog.value?.close()
  emit('signed-out')
  await router.replace(props.redirect)
}
</script>
