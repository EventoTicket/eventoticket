<template>
  <q-form class="column q-gutter-y-md" @submit="onSubmit">
    <q-card flat bordered>
      <q-card-section class="form-grid">
        <h2 class="col-all text-h5">Adresse de facturation</h2>
        <app-input
          v-model="billing.street"
          class="col-all"
          label-top="Rue"
          autocomplete="street-address"
          :rules="[required, maxLength(200)]"
        />
        <app-input
          v-model="billing.postalCode"
          class="col-third"
          label-top="Code postal"
          inputmode="numeric"
          autocomplete="postal-code"
          :rules="[required, postalCode]"
        />
        <app-input
          v-model="billing.city"
          class="col-half"
          label-top="Ville"
          autocomplete="address-level2"
          :rules="[required, maxLength(100)]"
        />
      </q-card-section>
    </q-card>

    <q-card flat bordered>
      <q-card-section class="form-grid">
        <h2 class="col-all text-h5">Carte de test</h2>
        <div class="col-all text-muted">Paiement simulé : seules les deux cartes de test existent.</div>
        <app-input
          v-model="card.holderName"
          class="col-all"
          label-top="Titulaire"
          :rules="[required, maxLength(100)]"
        />
        <app-select
          v-model="card.number"
          class="col-all"
          label-top="Numéro de carte"
          :options="testCards"
          :rules="[required]"
        />
        <app-select
          v-model="card.expiryMonth"
          class="col-third"
          label-top="Mois"
          placeholder="MM"
          :options="months"
          :rules="[required]"
        />
        <app-select
          v-model="card.expiryYear"
          class="col-third"
          label-top="Année"
          placeholder="AAAA"
          :options="years"
          :rules="[required]"
        />
        <app-input
          v-model="card.cvc"
          class="col-third"
          label-top="Cryptogramme"
          placeholder="123"
          inputmode="numeric"
          maxlength="3"
          :rules="[required, cvc]"
        />
      </q-card-section>
    </q-card>

    <q-btn
      type="submit"
      unelevated
      color="primary"
      size="lg"
      :label="`Payer ${formatPrice(amountInCents)}`"
      :loading="loading"
    />
  </q-form>
</template>

<script setup>
import { reactive } from 'vue'
import AppInput from './AppInput.vue'
import AppSelect from './AppSelect.vue'
import { formatPrice } from '@/utils/format.js'
import { cvc, maxLength, postalCode, required } from '@/utils/rules.js'

defineProps({
  amountInCents: { type: Number, required: true },
  loading: { type: Boolean, default: false },
})

// submit : le corps attendu par POST /bookings/:id/payments
const emit = defineEmits(['submit'])

const testCards = [
  { value: '4242424242424242', label: '4242 4242 4242 4242 (acceptée)' },
  { value: '4000000000000002', label: '4000 0000 0000 0002 (refusée)' },
]
const months = Array.from({ length: 12 }, (_, index) => ({
  value: index + 1,
  label: String(index + 1).padStart(2, '0'),
}))
const years = Array.from({ length: 10 }, (_, index) => new Date().getFullYear() + index)

const billing = reactive({ street: '', postalCode: '', city: '' })
const card = reactive({
  holderName: '',
  number: testCards[0].value,
  expiryMonth: null,
  expiryYear: null,
  cvc: '',
})

function onSubmit() {
  emit('submit', { billingAddress: { ...billing }, card: { ...card } })
}
</script>
