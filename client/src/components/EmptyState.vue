<template>
  <div class="column items-center text-center q-pa-xl text-muted">
    <q-icon :name="icon" size="48px" class="q-mb-md" />
    <div class="q-mb-md">{{ message }}</div>
    <slot />
  </div>
</template>

<script setup>
defineProps({
  icon: { type: String, default: 'search_off' },
  message: { type: String, required: true },
})
</script>
