<template>
  <q-btn-dropdown unelevated no-caps color="secondary" :label="user.firstName">
    <q-list style="min-width: 200px">
      <q-item v-close-popup clickable to="/tickets">
        <q-item-section>Mes billets</q-item-section>
      </q-item>
      <q-item v-if="user.role === 'organizer'" v-close-popup clickable to="/organizer/events">
        <q-item-section>Mes événements</q-item-section>
      </q-item>
      <q-separator />
      <q-item v-close-popup clickable @click="emit('logout')">
        <q-item-section>Se déconnecter</q-item-section>
      </q-item>
    </q-list>
  </q-btn-dropdown>
</template>

<script setup>
defineProps({
  user: { type: Object, required: true },
})

const emit = defineEmits(['logout'])
</script>
