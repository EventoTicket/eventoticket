<template>
  <q-form class="column q-gutter-y-md" @submit="emit('submit', { ...form })">
    <app-input
      v-model="form.email"
      label-top="Adresse e-mail"
      type="email"
      autocomplete="email"
      :rules="[required, email]"
    />
    <app-input
      v-model="form.password"
      label-top="Mot de passe"
      type="password"
      autocomplete="current-password"
      :rules="[required]"
    />
    <q-btn type="submit" unelevated color="primary" size="md" label="Se connecter" :loading="loading" />
  </q-form>
</template>

<script setup>
import { reactive } from 'vue'
import AppInput from './AppInput.vue'
import { email, required } from '@/utils/rules.js'

defineProps({
  loading: { type: Boolean, default: false },
})

// submit : { email, password }
const emit = defineEmits(['submit'])

const form = reactive({ email: '', password: '' })
</script>
