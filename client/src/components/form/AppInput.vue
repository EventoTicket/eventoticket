<template>
  <div class="app-field" :class="$attrs.class" :style="$attrs.style">
    <label v-if="labelTop" class="app-field__label" :for="inputId">{{ labelTop }}</label>
    <q-input
      ref="inputRef"
      v-bind="inputProps()"
      :for="inputId"
      :model-value="modelValue"
      :outlined="outlined"
      :dense="dense"
      :lazy-rules="lazyRules"
      :color="color"
      @update:model-value="emit('update:modelValue', $event)"
    >
      <template v-for="(_, name) in $slots" #[name]="slotProps">
        <slot :name="name" v-bind="slotProps ?? {}" />
      </template>
    </q-input>
  </div>
</template>

<script setup>
import { computed, useAttrs, useId, useTemplateRef } from 'vue'

defineOptions({ inheritAttrs: false })

const props = defineProps({
  modelValue: { type: [String, Number], default: '' },
  labelTop: { type: String, default: null },
  outlined: { type: Boolean, default: true },
  dense: { type: Boolean, default: false },
  lazyRules: { type: Boolean, default: true },
  color: { type: String, default: 'primary' },
})

const emit = defineEmits(['update:modelValue'])

const attrs = useAttrs()
const generatedId = useId()
const inputId = computed(() => attrs.for ?? generatedId)

// class et style vont sur l'enveloppe, le reste sur le champ.
// Avec un libellé au-dessus, le libellé flottant de Quasar est remplacé par un placeholder.
function inputProps() {
  const { class: _class, style: _style, ...field } = attrs

  return props.labelTop
    ? { ...field, label: undefined, placeholder: attrs.placeholder ?? props.labelTop }
    : field
}

const inputRef = useTemplateRef('inputRef')

defineExpose({
  focus: () => inputRef.value.focus(),
  blur: () => inputRef.value.blur(),
  select: () => inputRef.value.select(),
  validate: () => inputRef.value.validate(),
  resetValidation: () => inputRef.value.resetValidation(),
})
</script>
