<template>
  <div class="admin-shell min-h-screen bg-slate-50 lg:flex">
    <AdminSidebar />
    <main class="min-w-0 flex-1 p-4 sm:p-6 lg:p-10">
      <div class="mx-auto max-w-6xl"><slot /></div>
    </main>
  </div>
</template>
<script setup>
useHead({ title: 'Admin Dashboard | EventHub', meta: [{ name: 'robots', content: 'noindex, nofollow' }] })
</script>

<style scoped>
.admin-shell :deep(:focus-visible) {
  outline: 2px solid #2385c3;
  outline-offset: 3px;
}
@media (prefers-reduced-motion: reduce) {
  .admin-shell :deep(*), .admin-shell :deep(*::before), .admin-shell :deep(*::after) {
    animation-duration: .01ms !important;
    transition-duration: .01ms !important;
    animation-iteration-count: 1 !important;
  }
}
</style>
