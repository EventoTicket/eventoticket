<template>
  <div class="row items-center no-wrap q-gutter-x-sm">
    <q-btn
      round
      unelevated
      color="secondary"
      icon="remove"
      aria-label="Retirer une place"
      :disable="modelValue <= min"
      @click="emit('update:modelValue', modelValue - 1)"
    />
    <div class="text-h5 text-center" style="min-width: 40px">{{ modelValue }}</div>
    <q-btn
      round
      unelevated
      color="secondary"
      icon="add"
      aria-label="Ajouter une place"
      :disable="modelValue >= max"
      @click="emit('update:modelValue', modelValue + 1)"
    />
  </div>
</template>

<script setup>
defineProps({
  modelValue: { type: Number, required: true },
  min: { type: Number, default: 1 },
  max: { type: Number, default: 10 },
})

const emit = defineEmits(['update:modelValue'])
</script>
