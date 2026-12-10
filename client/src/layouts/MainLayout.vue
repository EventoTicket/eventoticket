<template>
  <q-layout view="hHh lpR fFf">
    <app-header :user="user" @logout="onLogout" />

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup>
import AppHeader from '@/components/AppHeader.vue'

// À brancher : l'utilisateur connecté (null pour un visiteur)
const user = null

function onLogout() {
  // À écrire : DELETE /tokens, puis effacer les données du compte
}
</script>
