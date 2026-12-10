<template>
  <div class="app-field" :class="$attrs.class" :style="$attrs.style">
    <label v-if="labelTop" class="app-field__label" :for="selectId">{{ labelTop }}</label>
    <q-select
      ref="selectRef"
      v-bind="selectProps()"
      :for="selectId"
      :model-value="modelValue"
      :outlined="outlined"
      :dense="dense"
      :lazy-rules="lazyRules"
      :color="color"
      emit-value
      map-options
      options-dense
      @update:model-value="emit('update:modelValue', $event)"
    >
      <template v-for="(_, name) in $slots" #[name]="slotProps">
        <slot :name="name" v-bind="slotProps ?? {}" />
      </template>
    </q-select>
  </div>
</template>

<script setup>
import { computed, useAttrs, useId, useTemplateRef } from 'vue'

defineOptions({ inheritAttrs: false })

const props = defineProps({
  modelValue: { type: [String, Number], default: null },
  labelTop: { type: String, default: null },
  placeholder: { type: String, default: null },
  outlined: { type: Boolean, default: true },
  dense: { type: Boolean, default: false },
  lazyRules: { type: Boolean, default: true },
  color: { type: String, default: 'primary' },
})

const emit = defineEmits(['update:modelValue'])

const attrs = useAttrs()
const generatedId = useId()
const selectId = computed(() => attrs.for ?? generatedId)

// class et style vont sur l'enveloppe, le reste sur le champ.
// q-select n'a pas de placeholder : on l'affiche tant qu'aucune valeur n'est choisie.
function selectProps() {
  const { class: _class, style: _style, ...field } = attrs
  const empty = props.modelValue === null || props.modelValue === ''

  return {
    ...field,
    label: props.labelTop ? undefined : attrs.label,
    ...(empty && props.placeholder && { displayValue: props.placeholder }),
  }
}

const selectRef = useTemplateRef('selectRef')

defineExpose({
  focus: () => selectRef.value.focus(),
  blur: () => selectRef.value.blur(),
  validate: () => selectRef.value.validate(),
  resetValidation: () => selectRef.value.resetValidation(),
})
</script>
