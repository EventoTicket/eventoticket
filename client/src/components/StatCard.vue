<template>
  <q-card flat bordered>
    <q-card-section>
      <div class="row items-center justify-between">
        <div class="eyebrow">{{ label }}</div>
        <q-icon :name="icon" color="primary" size="22px" />
      </div>
      <div class="text-h3 q-mt-sm">{{ value }}</div>
      <div v-if="caption" class="text-muted text-caption">{{ caption }}</div>
    </q-card-section>
  </q-card>
</template>

<script setup>
defineProps({
  label: { type: String, required: true },
  value: { type: [String, Number], required: true },
  icon: { type: String, required: true },
  caption: { type: String, default: null },
})
</script>
