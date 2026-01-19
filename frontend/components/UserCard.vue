<template>
  <UiCard hover>
    <div class="flex flex-col space-y-3">
      <div class="flex items-start justify-between">
        <div class="flex-1">
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-1">
            {{ user.name }}
          </h3>
          <p class="text-sm text-gray-600 dark:text-gray-400">
            {{ user.email }}
          </p>
        </div>
        <div class="flex flex-col items-end gap-2">
          <span
            v-if="user.age"
            class="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium"
          >
            {{ user.age }} ans
          </span>
          <span
            class="px-3 py-1 rounded-full text-xs font-medium"
            :class="user.role === 'ADMIN' ? 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300' : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'"
          >
            {{ user.role === 'ADMIN' ? 'Admin' : 'Utilisateur' }}
          </span>
        </div>
      </div>

      <div class="flex gap-2 pt-3 border-t border-gray-200 dark:border-dark-border">
        <UiButton variant="secondary" size="sm" @click="$emit('edit', user)">
          ✏️ Modifier
        </UiButton>
        <UiButton variant="danger" size="sm" @click="$emit('delete', user.id)">
          🗑️ Supprimer
        </UiButton>
      </div>
    </div>
  </UiCard>
</template>

<script setup lang="ts">
import type { User } from '~/types/user'
import UiCard from '~/components/ui/Card.vue'
import UiButton from '~/components/ui/Button.vue'

defineProps<{
  user: User
}>()

defineEmits<{
  edit: [user: User]
  delete: [id: string]
}>()
</script>
