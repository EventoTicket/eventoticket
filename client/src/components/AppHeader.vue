<template>
  <q-header class="app-header">
    <q-toolbar class="app-header__bar">
      <app-logo />

      <q-space />

      <nav class="gt-sm row items-center q-gutter-x-sm q-mr-md">
        <q-btn v-for="link in links" :key="link.to" flat no-caps :to="link.to" :label="link.label" />
      </nav>

      <q-btn flat round icon="menu" class="lt-md q-mr-sm" aria-label="Menu">
        <q-menu>
          <q-list style="min-width: 220px">
            <q-item v-for="link in links" :key="link.to" v-close-popup clickable :to="link.to">
              <q-item-section>{{ link.label }}</q-item-section>
            </q-item>
          </q-list>
        </q-menu>
      </q-btn>

      <account-menu v-if="user" :user="user" @logout="emit('logout')" />
      <q-btn v-else unelevated no-caps color="white" text-color="black" to="/login">
        <span class="gt-xs">Se connecter / S'inscrire</span>
        <span class="lt-sm">Connexion</span>
      </q-btn>
    </q-toolbar>
  </q-header>
</template>

<script setup>
import AccountMenu from './AccountMenu.vue'
import AppLogo from './AppLogo.vue'

defineProps({
  user: { type: Object, default: null },
})

const emit = defineEmits(['logout'])

const links = [
  { to: '/events', label: 'Explorer' },
  { to: '/tickets', label: 'Mes billets' },
  { to: '/organizer/events', label: 'Je suis organisateur' },
]
</script>

<style scoped lang="scss">
.app-header {
  background: rgba($dark-page, 0.88);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid $line;

  &__bar {
    max-width: 1200px;
    margin: 0 auto;
    min-height: 68px;
    padding: 0 24px;

    @media (max-width: $breakpoint-xs-max) {
      padding: 0 12px;
    }
  }
}
</style>
