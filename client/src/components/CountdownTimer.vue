<template>
  <span class="countdown">{{ display }}</span>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'

const props = defineProps({
  expiresAt: { type: String, required: true },
})

// Émis une fois quand le délai atteint zéro
const emit = defineEmits(['expired'])

const now = ref(Date.now())
const remaining = computed(() => Math.max(0, Math.ceil((new Date(props.expiresAt) - now.value) / 1000)))

const display = computed(() => {
  const minutes = String(Math.floor(remaining.value / 60)).padStart(2, '0')
  const seconds = String(remaining.value % 60).padStart(2, '0')
  return `${minutes}:${seconds}`
})

watch(remaining, (value, previous) => {
  if (value === 0 && previous > 0) emit('expired')
})

let timer
onMounted(() => {
  timer = setInterval(() => (now.value = Date.now()), 1000)
})
onBeforeUnmount(() => clearInterval(timer))
</script>

<style scoped>
.countdown {
  font-variant-numeric: tabular-nums;
}
</style>
