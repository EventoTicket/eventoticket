<template>
  <q-form class="form-grid" @submit="onSubmit">
    <app-input
      v-model="form.firstName"
      class="col-half"
      label-top="Prénom"
      autocomplete="given-name"
      :rules="[required, length(1, 50)]"
    />
    <app-input
      v-model="form.lastName"
      class="col-half"
      label-top="Nom"
      autocomplete="family-name"
      :rules="[required, length(1, 50)]"
    />
    <app-input
      v-model="form.email"
      class="col-all"
      label-top="Adresse e-mail"
      type="email"
      autocomplete="email"
      :rules="[required, email]"
    />
    <app-input
      v-model="form.password"
      class="col-all"
      label-top="Mot de passe"
      placeholder="12 caractères au moins"
      autocomplete="new-password"
      :type="showPassword ? 'text' : 'password'"
      :rules="[required, length(12, 128)]"
    >
      <template #append>
        <q-btn
          flat
          round
          dense
          :icon="showPassword ? 'visibility_off' : 'visibility'"
          aria-label="Afficher le mot de passe"
          @click="showPassword = !showPassword"
        />
      </template>
    </app-input>

    <q-checkbox v-model="isOrganizer" class="col-all" label="Je suis organisateur" />

    <app-input
      v-if="isOrganizer"
      v-model="form.organizationName"
      class="col-all"
      label-top="Nom de l'organisation"
      :rules="[required, length(2, 100)]"
    />

    <q-btn
      type="submit"
      class="col-all"
      unelevated
      color="primary"
      label="Créer mon compte"
      :loading="loading"
    />
  </q-form>
</template>

<script setup>
import { reactive, ref } from 'vue'
import AppInput from './AppInput.vue'
import { email, length, required } from '@/utils/rules.js'

defineProps({
  loading: { type: Boolean, default: false },
})

// submit : le corps attendu par POST /users
const emit = defineEmits(['submit'])

const form = reactive({
  firstName: '',
  lastName: '',
  email: '',
  password: '',
  organizationName: '',
})
const isOrganizer = ref(false)
const showPassword = ref(false)

function onSubmit() {
  const { organizationName, ...account } = form

  emit(
    'submit',
    isOrganizer.value
      ? { ...account, role: 'organizer', organizationName }
      : { ...account, role: 'user' },
  )
}
</script>
