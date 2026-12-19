<template>
  <section aria-labelledby="profile-title" class="space-y-6">
    <header>
      <h1 id="profile-title" class="text-3xl font-semibold tracking-tight text-brand-blue sm:text-4xl">My profile</h1>
      <p class="mt-2 text-sm text-slate-600">Manage your profile and account security.</p>
    </header>

    <div class="grid items-start gap-5 md:grid-cols-[minmax(15rem,1fr)_minmax(0,2fr)] md:grid-rows-[auto_1fr]">
      <section aria-labelledby="account-name" class="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm md:col-start-1 md:row-start-1">
        <div aria-hidden="true" class="h-24 bg-brand-blue bg-[radial-gradient(ellipse_at_top_right,#28749a,transparent_72%)]"></div>

        <div class="relative px-5 pb-5 sm:px-6">
          <div class="-mt-10 flex items-end justify-between gap-2">
            <div class="relative shrink-0">
              <div class="grid size-20 place-items-center overflow-hidden rounded-2xl border-4 border-white bg-brand-yellow text-2xl font-semibold text-brand-blue shadow-sm">
                <img
                  v-if="avatarSrc && failedAvatar !== avatarSrc"
                  :key="avatarSrc"
                  :src="avatarSrc"
                  alt=""
                  width="72"
                  height="72"
                  class="size-full object-cover"
                  @error="failedAvatar = avatarSrc"
                >
                <span v-else aria-hidden="true">{{ initials }}</span>
              </div>
              <button
                type="button"
                aria-label="Choose a profile photo"
                title="Choose a profile photo"
                :disabled="saving"
                class="absolute -bottom-1 -right-1 grid size-8 place-items-center rounded-full border-2 border-white bg-brand-blue text-white shadow-sm hover:bg-blue-900 disabled:cursor-not-allowed disabled:opacity-55"
                @click="photoInput?.click()"
              >
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M4 7h3l2-3h6l2 3h3a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Z" />
                  <circle cx="12" cy="13" r="4" />
                </svg>
              </button>
              <input ref="photoInput" type="file" accept="image/*" class="hidden" :disabled="saving" @change="selectPhoto">
            </div>
            <span v-if="roleLabel" class="mb-0.5 rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-brand-blue">
              {{ roleLabel }}
            </span>
          </div>

          <h2 id="account-name" class="mt-4 break-words text-xl font-semibold tracking-tight text-slate-900">{{ auth.user?.name }}</h2>

          <dl class="mt-4 space-y-4 border-t border-slate-100 pt-4">
            <div>
              <dt class="text-xs font-medium text-slate-600">Sign-in email</dt>
              <dd class="mt-1 [overflow-wrap:anywhere] text-sm font-medium text-slate-900">{{ auth.user?.email }}</dd>
            </div>
            <div v-if="memberSince">
              <dt class="text-xs font-medium text-slate-600">Member since</dt>
              <dd class="mt-1 text-sm font-medium text-slate-900">{{ memberSince }}</dd>
            </div>
          </dl>
        </div>
      </section>

      <form aria-labelledby="profile-details" class="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm md:col-start-2 md:row-span-2 md:row-start-1" @submit.prevent="save">
        <div class="border-b border-slate-100 px-5 py-5 sm:px-7">
          <h2 id="profile-details" class="text-lg font-semibold tracking-tight text-brand-blue">Profile details</h2>
        </div>

        <fieldset :disabled="saving" class="min-w-0 space-y-5 px-5 py-6 sm:px-7">
          <div>
            <label for="account-profile-name" class="field-label">Display name</label>
            <input id="account-profile-name" v-model.trim="form.name" class="field-control" autocomplete="name" required minlength="2">
          </div>

          <div>
            <label for="account-profile-bio" class="field-label">Biography</label>
            <textarea id="account-profile-bio" v-model.trim="form.bio" class="field-control min-h-28 resize-y" rows="4" />
          </div>

          <div>
            <label for="account-profile-avatar" class="field-label">Profile photo URL</label>
            <input
              id="account-profile-avatar"
              v-model.trim="form.avatarUrl"
              class="field-control"
              inputmode="url"
              placeholder="https://example.com/photo.jpg"
              aria-describedby="account-avatar-help"
              @input="clearSelectedPhoto"
            >
            <p id="account-avatar-help" class="mt-2 text-sm text-slate-600">Paste a direct image link or use the camera button to choose a photo up to 10 MB. Clear the URL to remove your photo.</p>
            <div v-if="selectedPhoto" class="mt-2 flex items-center justify-between gap-2 text-sm text-slate-600">
              <span class="min-w-0 break-all">{{ selectedPhoto.name }}</span>
              <button type="button" class="shrink-0 font-medium text-brand-blue hover:underline" @click="clearSelectedPhoto">Cancel</button>
            </div>
          </div>
        </fieldset>

        <div class="flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-slate-100 bg-slate-50/80 px-5 py-4 sm:px-7">
          <button
            type="submit"
            :disabled="saving || !hasChanges"
            :aria-busy="saving"
            class="w-full rounded-xl bg-brand-blue px-5 py-2.5 text-sm font-semibold text-white shadow-sm motion-safe:transition-colors enabled:hover:bg-blue-900 disabled:cursor-not-allowed disabled:opacity-55 sm:w-auto"
          >
            {{ saving ? 'Saving…' : 'Save profile' }}
          </button>
          <p v-if="errorMessage" role="alert" class="text-sm font-medium text-red-700">{{ errorMessage }}</p>
          <p role="status" class="text-sm font-medium text-emerald-800">{{ successMessage }}</p>
        </div>
      </form>

      <section aria-labelledby="profile-security" class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:px-6 md:col-start-1 md:row-start-2">
        <h2 id="profile-security" class="text-base font-semibold text-brand-blue">Account security</h2>
        <NuxtLink to="/auth/forgot-password" class="mt-3 inline-flex min-h-10 items-center rounded-lg border border-slate-300 px-3 text-sm font-semibold text-brand-blue motion-safe:transition-colors hover:border-brand-blue/40 hover:bg-blue-50">
          Reset password by email
        </NuxtLink>
      </section>
    </div>
  </section>
</template>

<script setup lang="ts">
import { getProfileInitials, profileRoleLabels } from '../../utils/userProfile'
import { getApiErrorMessage } from '../../utils/apiHelpers'

const auth = useAuthStore()
const { $authFetch } = useApi()
const roleLabel = computed(() => auth.user ? profileRoleLabels[auth.user.role] : '')
const savedProfile = computed(() => ({
  name: auth.user?.name ?? '',
  bio: auth.user?.bio ?? '',
  avatarUrl: auth.user?.avatarUrl ?? '',
}))
const form = reactive({ ...savedProfile.value })
const saving = ref(false)
const successMessage = ref('')
const errorMessage = ref('')
const failedAvatar = ref('')
const photoInput = ref<HTMLInputElement | null>(null)
const selectedPhoto = ref<File | null>(null)
const photoPreview = ref('')

const avatarChanged = computed(() => !!selectedPhoto.value || form.avatarUrl !== savedProfile.value.avatarUrl)
const hasChanges = computed(() => avatarChanged.value
  || form.name !== savedProfile.value.name
  || form.bio !== savedProfile.value.bio)

function isImageUrl(value: string) {
  try {
    const url = new URL(value)
    return url.protocol === 'https:' || url.protocol === 'http:'
  } catch {
    return false
  }
}

const avatarSrc = computed(() => {
  if (photoPreview.value) return photoPreview.value
  if (!avatarChanged.value) return auth.user?.avatar || ''
  return isImageUrl(form.avatarUrl) ? form.avatarUrl : ''
})

function clearSelectedPhoto() {
  if (photoPreview.value) URL.revokeObjectURL(photoPreview.value)
  photoPreview.value = ''
  selectedPhoto.value = null
}

function selectPhoto(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  input.value = ''
  if (!file) return

  successMessage.value = ''
  errorMessage.value = ''
  if (!file.type.startsWith('image/') || !file.size) {
    errorMessage.value = 'Choose a valid image file.'
    return
  }
  if (file.size > 10 * 1024 * 1024) {
    errorMessage.value = 'Choose an image up to 10 MB.'
    return
  }

  clearSelectedPhoto()
  selectedPhoto.value = file
  photoPreview.value = URL.createObjectURL(file)
}

onBeforeUnmount(clearSelectedPhoto)

watch(avatarSrc, () => { failedAvatar.value = '' })
watch(form, () => {
  successMessage.value = ''
  errorMessage.value = ''
}, { flush: 'sync' })

const initials = computed(() => getProfileInitials(auth.user?.name))

const memberSince = computed(() => {
  const timestamp = auth.user?.createdAt
  if (!timestamp) return ''
  const date = new Date(timestamp)
  return Number.isNaN(date.getTime()) ? '' : new Intl.DateTimeFormat('en', {
    month: 'long', year: 'numeric', timeZone: 'UTC',
  }).format(date)
})

async function save() {
  if (saving.value || !hasChanges.value) return

  successMessage.value = ''
  errorMessage.value = ''
  if (!selectedPhoto.value && avatarChanged.value && form.avatarUrl && !isImageUrl(form.avatarUrl)) {
    errorMessage.value = 'Enter a complete photo URL starting with https:// or http://.'
    return
  }

  saving.value = true
  try {
    if (selectedPhoto.value) {
      const body = new FormData()
      body.append('image', selectedPhoto.value)
      const { url } = await $authFetch<{ url: string }>('/uploads/profile-image', {
        method: 'POST',
        body,
      })
      form.avatarUrl = url
      clearSelectedPhoto()
    }

    const updated = await auth.updateProfile({
      name: form.name,
      bio: form.bio,
      ...(avatarChanged.value ? { avatarUrl: form.avatarUrl || null } : {}),
    })
    if (!updated) {
      errorMessage.value = 'Your session has expired. Sign in again to save your profile.'
      return
    }
    Object.assign(form, savedProfile.value)
    successMessage.value = 'Profile saved.'
  } catch (error) {
    errorMessage.value = getApiErrorMessage(error, 'Could not save your profile. Please try again.')
  } finally {
    saving.value = false
  }
}
</script>

<style scoped>
@reference "../../assets/css/tailwind.css";

.field-label {
  @apply mb-2 block text-sm font-semibold text-slate-800;
}

.field-control {
  @apply block w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-500 hover:border-slate-400 focus:border-brand-blue disabled:bg-slate-50;
}
</style>
