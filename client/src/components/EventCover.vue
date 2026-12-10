<template>
  <div class="event-cover" :class="`event-cover--${category}`">
    <q-img v-if="imageUrl" :src="imageUrl" :alt="title" fit="cover" class="fit" />
    <q-icon v-else :name="icons[category] ?? 'event'" />
    <slot />
  </div>
</template>

<script setup>
defineProps({
  imageUrl: { type: String, default: null },
  category: { type: String, default: null },
  title: { type: String, default: '' },
})

const icons = {
  concert: 'mic_external_on',
  party: 'nightlife',
  festival: 'festival',
  show: 'theater_comedy',
  conference: 'co_present',
}
</script>

<style scoped lang="scss">
.event-cover {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  border-radius: $radius-lg;
  background: linear-gradient(135deg, $primary, #0a1f44);

  > .q-icon {
    font-size: 72px;
    color: rgba(white, 0.35);
  }

  &--party {
    background: linear-gradient(135deg, #7c3aed, $primary);
  }
  &--festival {
    background: linear-gradient(135deg, #f97316, #db2777);
  }
  &--show {
    background: linear-gradient(135deg, #db2777, #4c1d95);
  }
  &--conference {
    background: linear-gradient(135deg, #0d9488, #0f2a4a);
  }
}
</style>
