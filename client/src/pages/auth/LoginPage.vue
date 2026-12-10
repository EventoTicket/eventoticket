<template>
  <q-page>
    <div class="container container--narrow">
      <h1 class="text-h3 q-mb-sm">Connexion</h1>
      <p class="text-muted q-mb-lg">Retrouve tes billets et tes réservations.</p>

      <error-banner :problem="problem" />

      <q-card flat bordered>
        <q-card-section class="q-pa-lg">
          <login-form :loading="loading" @submit="onSubmit" />
        </q-card-section>
      </q-card>

      <div class="text-center q-mt-md">
        Pas encore de compte ?
        <router-link to="/register" class="text-primary text-weight-bold">S'inscrire</router-link>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import ErrorBanner from '@/components/ErrorBanner.vue'
import LoginForm from '@/components/form/LoginForm.vue'

// À brancher
const loading = false
const problem = null

function onSubmit(credentials) {
  // À écrire : POST /tokens avec `credentials`
}
</script>
