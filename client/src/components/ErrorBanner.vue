<template>
  <!-- Affiche une erreur de l'API au format Problem Details -->
  <q-banner v-if="problem" class="error-banner q-mb-md" role="alert">
    <template #avatar>
      <q-icon name="error_outline" color="negative" />
    </template>
    <div class="text-weight-bold">{{ problem.title }}</div>
    <div v-if="problem.detail" class="text-muted">{{ problem.detail }}</div>
  </q-banner>
</template>

<script setup>
defineProps({
  problem: { type: Object, default: null },
})
</script>

<style scoped lang="scss">
.error-banner {
  background: rgba($negative, 0.12);
  border: 1px solid rgba($negative, 0.4);
  border-radius: $generic-border-radius;
}
</style>
