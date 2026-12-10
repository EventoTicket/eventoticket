<template>
  <q-form class="column q-gutter-y-md" @submit="onSubmit">
    <q-card flat bordered>
      <q-card-section class="form-grid">
        <h2 class="col-all text-h5">L'événement</h2>
        <app-input
          v-model="form.title"
          class="col-all"
          label-top="Titre"
          :rules="[required, length(3, 120)]"
        />
        <app-select
          v-model="form.category"
          class="col-half"
          label-top="Catégorie"
          placeholder="Choisir"
          :options="CATEGORIES"
          :rules="[required]"
        />
        <app-input
          v-model="form.venue"
          class="col-half"
          label-top="Lieu"
          placeholder="Salle ou site"
          :disable="locked"
          :rules="[required, maxLength(120)]"
        />
        <app-input
          v-model="form.description"
          class="col-all"
          label-top="Description"
          type="textarea"
          rows="5"
          counter
          maxlength="2000"
          :rules="[required]"
        />
      </q-card-section>
    </q-card>

    <q-card flat bordered>
      <q-card-section class="form-grid">
        <h2 class="col-all text-h5">Adresse et dates</h2>
        <app-input
          v-model="form.street"
          class="col-all"
          label-top="Rue"
          :disable="locked"
          :rules="[required, maxLength(200)]"
        />
        <app-input
          v-model="form.postalCode"
          class="col-third"
          label-top="Code postal"
          inputmode="numeric"
          :disable="locked"
          :rules="[required, postalCode]"
        />
        <app-input
          v-model="form.city"
          class="col-third"
          label-top="Ville"
          :disable="locked"
          :rules="[required, maxLength(100)]"
        />
        <div class="col-third gt-xs" />
        <app-input
          v-model="form.startsAt"
          class="col-half"
          label-top="Début"
          type="datetime-local"
          :disable="locked"
          :rules="[required]"
        />
        <app-input
          v-model="form.endsAt"
          class="col-half"
          label-top="Fin"
          type="datetime-local"
          :disable="locked"
          :rules="[required, afterStart]"
        />
      </q-card-section>
    </q-card>

    <q-card flat bordered>
      <q-card-section class="form-grid">
        <h2 class="col-all text-h5">Billetterie</h2>
        <app-input
          v-model.number="form.price"
          class="col-half"
          label-top="Prix d'une place"
          type="number"
          step="0.01"
          suffix="€"
          :rules="[required, between(1, 1000)]"
        />
        <app-input
          v-model.number="form.capacity"
          class="col-half"
          label-top="Capacité"
          type="number"
          suffix="places"
          :rules="[required, between(1, 10000)]"
        />
      </q-card-section>
    </q-card>

    <div class="row justify-end q-gutter-sm">
      <q-btn flat no-caps label="Annuler" to="/organizer/events" />
      <q-btn type="submit" unelevated color="primary" :label="submitLabel" :loading="loading" />
    </div>
  </q-form>
</template>

<script setup>
import { reactive, watch } from 'vue'
import AppInput from './AppInput.vue'
import AppSelect from './AppSelect.vue'
import { CATEGORIES } from '@/utils/categories.js'
import { between, length, maxLength, postalCode, required } from '@/utils/rules.js'

const props = defineProps({
  // Événement à modifier, au format de la vue organisateur
  event: { type: Object, default: null },
  // Événement publié : les dates, le lieu et l'adresse sont figés
  locked: { type: Boolean, default: false },
  loading: { type: Boolean, default: false },
  submitLabel: { type: String, default: 'Enregistrer' },
})

// submit : le corps attendu par POST /events ou PATCH /events/:id
const emit = defineEmits(['submit'])

const form = reactive({})

// "2027-04-17T21:00:00Z" -> valeur d'un champ datetime-local, en heure locale
function toLocalInput(iso) {
  if (!iso) return ''
  const date = new Date(iso)
  return new Date(date - date.getTimezoneOffset() * 60000).toISOString().slice(0, 16)
}

// Le formulaire se remplit aussi quand l'événement arrive après l'affichage
watch(
  () => props.event,
  (event) => {
    Object.assign(form, {
      title: event?.title ?? '',
      description: event?.description ?? '',
      category: event?.category ?? null,
      venue: event?.venue ?? '',
      street: event?.address.street ?? '',
      postalCode: event?.address.postalCode ?? '',
      city: event?.address.city ?? '',
      startsAt: toLocalInput(event?.startsAt),
      endsAt: toLocalInput(event?.endsAt),
      price: event ? event.priceInCents / 100 : null,
      capacity: event?.capacity ?? null,
    })
  },
  { immediate: true },
)

const afterStart = (value) => value > form.startsAt || 'La fin doit suivre le début'

function onSubmit() {
  const editable = {
    title: form.title,
    description: form.description,
    category: form.category,
    priceInCents: Math.round(form.price * 100),
    capacity: form.capacity,
  }

  if (props.locked) return emit('submit', editable)

  emit('submit', {
    ...editable,
    venue: form.venue,
    address: { street: form.street, postalCode: form.postalCode, city: form.city },
    startsAt: new Date(form.startsAt).toISOString(),
    endsAt: new Date(form.endsAt).toISOString(),
  })
}
</script>
