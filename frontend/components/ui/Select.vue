<template>
  <div class="mb-4">
    <label v-if="label" :for="selectId" class="label">
      {{ label }}
      <span v-if="required" class="text-red-500 ml-1">*</span>
    </label>
    <select
      :id="selectId"
      :value="modelValue"
      :required="required"
      :disabled="disabled"
      :class="selectClasses"
      @change="handleChange"
      @blur="$emit('blur')"
    >
      <option v-if="placeholder" value="" disabled selected>{{ placeholder }}</option>
      <option
        v-for="option in options"
        :key="option.value"
        :value="option.value"
      >
        {{ option.label }}
      </option>
    </select>
    <p v-if="error" class="mt-1 text-sm text-red-600 dark:text-red-400">
      {{ error }}
    </p>
    <p v-else-if="hint" class="mt-1 text-sm text-gray-500 dark:text-gray-400">
      {{ hint }}
    </p>
  </div>
</template>

<script setup lang="ts">
interface Option {
  label: string
  value: string | number
}

const props = withDefaults(
  defineProps<{
    modelValue: string | number | undefined | null
    options: Option[]
    label?: string
    placeholder?: string
    error?: string
    hint?: string
    required?: boolean
    disabled?: boolean
  }>(),
  {
    required: false,
    disabled: false,
  }
)

const emit = defineEmits<{
  'update:modelValue': [value: string | number]
  blur: []
}>()

const selectId = computed(() => `select-${Math.random().toString(36).substring(7)}`)

const selectClasses = computed(() => {
  const base = 'input'
  const errorClass = props.error ? 'border-red-500 focus:ring-red-500' : ''
  return `${base} ${errorClass}`
})

const handleChange = (event: Event) => {
  const target = event.target as HTMLSelectElement
  emit('update:modelValue', target.value)
}
</script>
