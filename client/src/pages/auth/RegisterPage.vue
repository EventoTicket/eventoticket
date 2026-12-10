<template>
  <q-page>
    <div class="container container--narrow">
      <h1 class="text-h3 q-mb-sm">Créer un compte</h1>
      <p class="text-muted q-mb-lg">Quelques informations et la soirée commence.</p>

      <error-banner :problem="problem" />

      <q-card flat bordered>
        <q-card-section class="q-pa-lg">
          <register-form :loading="loading" @submit="onSubmit" />
        </q-card-section>
      </q-card>

      <div class="text-center q-mt-md">
        Déjà inscrit ?
        <router-link to="/login" class="text-primary text-weight-bold">Se connecter</router-link>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import ErrorBanner from '@/components/ErrorBanner.vue'
import RegisterForm from '@/components/form/RegisterForm.vue'

// À brancher
const loading = false
const problem = null

function onSubmit(account) {
  // À écrire : POST /users avec `account`
}
</script>
