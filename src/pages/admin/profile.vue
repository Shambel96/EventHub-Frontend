<template>
  <section class="max-w-2xl space-y-6">
    <h1 class="text-3xl font-black text-brand-blue">My profile</h1>
    <form class="space-y-5 rounded-3xl border border-gray-200 bg-white p-6 shadow-sm" @submit.prevent="save">
      <div class="flex items-center gap-4">
        <img v-if="auth.user?.avatar" :src="auth.user.avatar" alt="" class="h-16 w-16 rounded-xl object-cover">
        <div><p class="font-bold">{{ auth.user?.name }}</p><p class="text-sm text-gray-600">{{ auth.user?.email }}</p></div>
      </div>
      <label>Name<input v-model.trim="form.name" required minlength="2"></label>
      <label>Biography<textarea v-model.trim="form.bio" rows="4" /></label>
      <label>Avatar URL<input v-model.trim="form.avatarUrl" type="url"></label>
      <div class="flex flex-wrap items-center gap-5">
        <button :disabled="saving" class="rounded-xl bg-brand-blue px-5 py-3 font-bold text-white disabled:opacity-60">{{ saving ? 'Saving…' : 'Save profile' }}</button>
        <NuxtLink to="/auth/forgot-password" class="text-brand-blue underline">Reset password by email</NuxtLink>
      </div>
      <p role="status">{{ message }}</p>
    </form>
  </section>
</template>
<script setup>
definePageMeta({ layout: 'admin', middleware: 'admin' })
const auth = useAuthStore()
const form = reactive({ name: auth.user?.name || '', bio: auth.user?.bio || '', avatarUrl: auth.user?.avatarUrl || '' })
const saving = ref(false)
const message = ref('')
async function save() {
  saving.value = true
  message.value = ''
  try {
    await auth.updateProfile({ ...form, avatarUrl: form.avatarUrl || null })
    message.value = 'Profile saved.'
  } catch (error) {
    message.value = error.data?.message || 'Could not save your profile.'
  } finally {
    saving.value = false
  }
}
</script>
<style scoped>
label { display: grid; gap: .35rem; font-weight: 600; }
input, textarea { border: 1px solid #cbd5e1; border-radius: .65rem; padding: .65rem .85rem; font-weight: normal; }
</style>
