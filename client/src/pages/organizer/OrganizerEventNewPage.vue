<template>
  <q-page class="q-pa-lg">
    <div style="max-width: 820px">
      <h1 class="text-h3 q-mb-sm">Nouvel événement</h1>
      <p class="text-muted q-mb-lg">Il est créé en brouillon : vous le publierez ensuite.</p>

      <error-banner :problem="problem" />

      <event-form submit-label="Créer le brouillon" :loading="loading" @submit="onSubmit" />
    </div>
  </q-page>
</template>

<script setup>
import ErrorBanner from '@/components/ErrorBanner.vue'
import EventForm from '@/components/form/EventForm.vue'

// À brancher
const loading = false
const problem = null

function onSubmit(event) {
  // À écrire : POST /events avec `event`
}
</script>
