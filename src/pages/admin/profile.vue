<template>
  <AccountProfile />
</template>

<script setup lang="ts">
import AccountProfile from '../../components/common/AccountProfile.vue'

definePageMeta({ layout: 'admin', middleware: 'admin' })
useHead({ title: 'My profile | EventHub Admin' })
</script>
