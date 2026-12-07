import { useAuthStore } from '../stores/auth'

export default defineNuxtRouteMiddleware(async (to) => {
  if (import.meta.server) return
  const auth = useAuthStore()
  auth.hydrate()
  if (auth.token) {
    try {
      await auth.fetchProfile()
    } catch (error) {
      if (auth.token) throw error
    }
  }
  if (!auth.token) return navigateTo({ path: '/auth/login', query: { redirect: to.fullPath } })
  if (!auth.isAdmin) return navigateTo('/')
})
