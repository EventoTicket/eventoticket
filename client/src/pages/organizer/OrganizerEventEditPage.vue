<template>
  <q-page class="q-pa-lg">
    <div style="max-width: 820px">
      <div class="row items-center justify-between q-mb-lg q-gutter-sm">
        <h1 class="text-h3">{{ event.title }}</h1>
        <q-btn
          v-if="event.status === 'draft'"
          unelevated
          color="positive"
          text-color="black"
          icon="publish"
          label="Publier"
          :loading="loading"
          @click="onPublish"
        />
        <q-btn v-else outline color="primary" icon="visibility" label="Voir la page publique" :to="`/events/${event.id}`" />
      </div>

      <q-banner v-if="event.status === 'published'" class="published-banner q-mb-md">
        <template #avatar><q-icon name="lock" color="primary" /></template>
        Événement publié : les dates, le lieu et l'adresse ne se modifient plus.
      </q-banner>

      <error-banner :problem="problem" />

      <event-form :event="event" :locked="event.status === 'published'" :loading="loading" @submit="onSubmit" />

      <!-- Bonus : l'image de l'événement -->
      <q-card flat bordered class="q-mt-lg">
        <q-card-section class="q-pa-lg">
          <h2 class="text-h5 q-mb-md">Image</h2>
          <event-cover :image-url="event.imageUrl" :category="event.category" :title="event.title" style="max-width: 360px" />
          <q-form class="row items-center q-gutter-sm q-mt-md" @submit="onUpload">
            <q-file v-model="image" outlined class="col" accept="image/jpeg,image/png,image/webp" label="JPEG, PNG ou WebP, 2 Mo au plus">
              <template #prepend><q-icon name="image" /></template>
            </q-file>
            <q-btn type="submit" unelevated color="secondary" label="Envoyer" :disable="!image" />
          </q-form>
        </q-card-section>
      </q-card>
    </div>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import ErrorBanner from '@/components/ErrorBanner.vue'
import EventCover from '@/components/EventCover.vue'
import EventForm from '@/components/form/EventForm.vue'
import { demoOrganizerEvents } from '@/demo/data.js'

const route = useRoute()

// À brancher : l'événement, brouillon compris (GET /users/me/events/:id)
const event = demoOrganizerEvents.find((item) => item.id === route.params.id) ?? demoOrganizerEvents[0]
const loading = false
const problem = null

const image = ref(null)

function onSubmit(changes) {
  // À écrire : PATCH /events/:id avec `changes`
}

function onPublish() {
  // À écrire : PATCH /events/:id avec { status: 'published' }
}

function onUpload() {
  // Bonus : PUT /events/:id/image, en multipart/form-data, champ `image`
}
</script>

<style scoped lang="scss">
.published-banner {
  background: rgba($primary, 0.14);
  border: 1px solid rgba($primary, 0.5);
  border-radius: $generic-border-radius;
}
</style>
