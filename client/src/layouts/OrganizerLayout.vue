<template>
  <q-layout view="lHh LpR lFf">
    <q-header class="organizer-header">
      <q-toolbar class="q-px-lg" style="min-height: 68px">
        <q-btn flat round icon="menu" class="lt-md q-mr-sm" aria-label="Menu" @click="drawer = !drawer" />
        <div class="eyebrow">Espace organisateur</div>
        <q-space />
        <account-menu :user="user" @logout="onLogout" />
      </q-toolbar>
    </q-header>

    <q-drawer v-model="drawer" show-if-above bordered :width="260">
      <div class="column full-height q-pa-md">
        <app-logo class="q-pa-sm" />

        <q-card flat bordered class="q-my-md">
          <q-card-section>
            <div class="eyebrow">Organisation</div>
            <div class="text-h6 text-ellipsis">{{ user.organizationName }}</div>
          </q-card-section>
        </q-card>

        <q-list class="organizer-nav">
          <q-item clickable exact to="/organizer/events">
            <q-item-section avatar><q-icon name="event" /></q-item-section>
            <q-item-section>Mes événements</q-item-section>
          </q-item>
          <q-item clickable to="/organizer/events/new">
            <q-item-section avatar><q-icon name="add_circle_outline" /></q-item-section>
            <q-item-section>Créer un événement</q-item-section>
          </q-item>
        </q-list>

        <q-space />

        <q-list>
          <q-item clickable to="/">
            <q-item-section avatar><q-icon name="arrow_back" /></q-item-section>
            <q-item-section>Retour au site</q-item-section>
          </q-item>
        </q-list>
      </div>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { ref } from 'vue'
import AccountMenu from '@/components/AccountMenu.vue'
import AppLogo from '@/components/AppLogo.vue'
import { demoOrganizer } from '@/demo/data.js'

// À brancher : l'organisateur connecté
const user = demoOrganizer

const drawer = ref(false)

function onLogout() {
  // À écrire : DELETE /tokens, puis effacer les données du compte
}
</script>

<style scoped lang="scss">
.organizer-header {
  background: rgba($dark-page, 0.88);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid $line;
}

.organizer-nav {
  .q-item {
    border-radius: $button-border-radius;
    margin-bottom: 4px;
  }

  .q-item.q-router-link--active {
    background: rgba($primary, 0.45);
    color: white;
  }
}
</style>
