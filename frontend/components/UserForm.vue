<template>
  <form @submit.prevent="handleSubmit" class="space-y-4">
    <UiInput
      v-model="formData.name"
      label="Nom"
      placeholder="John Doe"
      required
      :error="errors.name"
    />

    <UiInput
      v-model="formData.email"
      type="email"
      label="Email"
      placeholder="john@example.com"
      required
      :error="errors.email"
    />

    <UiSelect
      v-model="formData.role"
      label="Rôle"
      :options="roleOptions"
      required
    />

    <UiInput
      v-model.number="formData.age"
      type="number"
      label="Âge"
      placeholder="30"
      :error="errors.age"
      hint="Optionnel"
    />

    <div class="flex justify-end gap-3 pt-4">
      <UiButton variant="secondary" type="button" @click="$emit('cancel')">
        Annuler
      </UiButton>
      <UiButton variant="primary" type="submit" :loading="loading">
        {{ mode === 'create' ? 'Créer' : 'Modifier' }}
      </UiButton>
    </div>
  </form>
</template>

<script setup lang="ts">
import type { User, CreateUserDto } from '~/types/user'
import UiInput from '~/components/ui/Input.vue'
import UiButton from '~/components/ui/Button.vue'
import UiSelect from '~/components/ui/Select.vue'

const props = withDefaults(
  defineProps<{
    user?: User
    mode?: 'create' | 'edit'
    loading?: boolean
  }>(),
  {
    mode: 'create',
    loading: false,
  }
)

const emit = defineEmits<{
  submit: [data: CreateUserDto]
  cancel: []
}>()

const roleOptions = [
  { label: 'Utilisateur', value: 'USER' },
  { label: 'Administrateur', value: 'ADMIN' },
]

const formData = reactive<CreateUserDto>({
  name: props.user?.name || '',
  email: props.user?.email || '',
  age: props.user?.age || undefined,
  role: props.user?.role || 'USER',
})

const errors = reactive({
  name: '',
  email: '',
  age: '',
})

const validateForm = () => {
  let isValid = true
  
  // Reset errors
  errors.name = ''
  errors.email = ''
  errors.age = ''

  // Validate name
  if (!formData.name || formData.name.trim().length < 2) {
    errors.name = 'Le nom doit contenir au moins 2 caractères'
    isValid = false
  }

  // Validate email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!formData.email || !emailRegex.test(formData.email)) {
    errors.email = 'Email invalide'
    isValid = false
  }

  // Validate age
  if (formData.age && (formData.age < 0 || formData.age > 150)) {
    errors.age = 'Âge invalide'
    isValid = false
  }

  return isValid
}

const handleSubmit = () => {
  if (validateForm()) {
    emit('submit', { ...formData })
  }
}

// Watch user prop for edit mode
watch(() => props.user, (newUser) => {
  if (newUser) {
    formData.name = newUser.name
    formData.email = newUser.email
    formData.age = newUser.age
    formData.role = newUser.role || 'USER'
  }
}, { immediate: true })
</script>
