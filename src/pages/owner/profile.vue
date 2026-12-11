<template>
  <AccountProfile />
</template>

<script setup lang="ts">
import AccountProfile from '../../components/common/AccountProfile.vue'

definePageMeta({ layout: 'owner', middleware: 'owner' })
useHead({ title: 'My profile | EventHub Owner' })
</script>
