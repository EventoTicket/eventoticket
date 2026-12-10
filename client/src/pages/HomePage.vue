<template>
  <q-page>
    <div class="container">
      <section class="hero">
        <h1 class="hero__title">Chope ton billet,<br />crée des souvenirs</h1>
        <p class="hero__subtitle">
          Concerts, soirées, festivals et conférences : réserve tes places en quelques secondes.
        </p>
        <div class="row q-gutter-sm">
          <q-btn unelevated color="white" text-color="black" size="md" label="Explorer les événements" to="/events" />
          <q-btn outline color="white" size="md" label="Je suis organisateur" to="/organizer/events" />
        </div>
      </section>

      <section class="q-mt-xl">
        <div class="row items-end justify-between q-mb-lg q-gutter-sm">
          <h2 class="text-h3">Prochains événements</h2>
          <q-btn flat no-caps color="primary" icon-right="arrow_forward" label="Tout voir" to="/events" />
        </div>

        <div class="grid-events">
          <event-card v-for="event in events" :key="event.id" :event="event" />
        </div>
      </section>
    </div>
  </q-page>
</template>

<script setup>
import EventCard from '@/components/EventCard.vue'
import { demoEvents } from '@/demo/data.js'

// À brancher : les prochains événements (GET /events)
const events = demoEvents
</script>

<style scoped lang="scss">
.hero {
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  min-height: 520px;
  padding: clamp(24px, 5vw, 56px);
  border: 1px solid $line;
  border-radius: 28px;
  // Le voile assombrit le bas et la gauche, là où se trouve le texte
  background:
    linear-gradient(to top, rgba(black, 0.85), rgba(black, 0.15) 70%),
    linear-gradient(to right, rgba(black, 0.55), transparent 65%),
    url('@/assets/hero.jpg') center 70% / cover no-repeat;

  &__title {
    font-size: clamp(1.75rem, 4.6vw, 3.5rem);
    line-height: 1.15;
  }

  &__subtitle {
    max-width: 520px;
    margin: 20px 0 28px;
    font-size: 1.05rem;
    color: rgba(white, 0.85);
  }
}
</style>
