<template>
  <div class="min-h-screen bg-[var(--color-bg-secondary)]">
    <!-- Header -->
    <header class="bg-white dark:bg-dark-card shadow-sm border-b border-gray-200 dark:border-dark-border">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div class="flex items-center justify-between">
          <div>
            <h1 class="text-2xl font-bold text-gray-900 dark:text-white">
              👥 Gestion des Utilisateurs
            </h1>
            <p class="text-sm text-gray-600 dark:text-gray-400 mt-1">
              Fullstack App - Nuxt 3 + NestJS + Firebase
            </p>
          </div>
          <ThemeToggle />
        </div>
      </div>
    </header>

    <!-- Main Content -->
    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Actions Bar -->
      <div class="flex items-center justify-between mb-6">
        <div class="flex items-center gap-4">
          <UiButton @click="openCreateModal">
            ➕ Nouvel Utilisateur
          </UiButton>
          <UiButton variant="secondary" @click="refreshUsers" :loading="usersStore.loading">
            🔄 Actualiser
          </UiButton>
        </div>
        
        <div class="text-sm text-gray-600 dark:text-gray-400">
          {{ usersStore.users.length }} utilisateur(s)
        </div>
      </div>

      <!-- Loading State -->
      <LoadingSpinner v-if="usersStore.loading && !usersStore.users.length" />

      <!-- Empty State -->
      <div
        v-else-if="!usersStore.loading && usersStore.users.length === 0"
        class="text-center py-12"
      >
        <div class="text-6xl mb-4">📭</div>
        <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">
          Aucun utilisateur
        </h3>
        <p class="text-gray-600 dark:text-gray-400 mb-6">
          Commencez par créer votre premier utilisateur
        </p>
        <UiButton @click="openCreateModal">
          ➕ Créer un utilisateur
        </UiButton>
      </div>

      <!-- Users Grid -->
      <div
        v-else
        class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in"
      >
        <UserCard
          v-for="user in usersStore.users"
          :key="user.id"
          :user="user"
          @edit="openEditModal"
          @delete="handleDelete"
        />
      </div>

      <!-- Error State -->
      <div
        v-if="usersStore.error"
        class="mt-6 p-4 bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500 text-red-700 dark:text-red-300"
      >
        <p class="font-medium">Erreur:</p>
        <p class="text-sm">{{ usersStore.error }}</p>
      </div>
    </main>

    <!-- Create/Edit Modal -->
    <UiModal
      v-model="showModal"
      :title="modalMode === 'create' ? 'Créer un utilisateur' : 'Modifier l\'utilisateur'"
      size="md"
    >
      <UserForm
        :user="selectedUser"
        :mode="modalMode"
        :loading="usersStore.loading"
        @submit="handleSubmit"
        @cancel="closeModal"
      />
    </UiModal>

    <!-- Delete Confirmation Modal -->
    <UiModal
      v-model="showDeleteConfirm"
      title="Confirmer la suppression"
      size="sm"
    >
      <p class="text-gray-700 dark:text-gray-300 mb-6">
        Êtes-vous sûr de vouloir supprimer cet utilisateur ? Cette action est irréversible.
      </p>
      <template #footer>
        <UiButton variant="secondary" @click="showDeleteConfirm = false">
          Annuler
        </UiButton>
        <UiButton variant="danger" :loading="usersStore.loading" @click="confirmDelete">
          Supprimer
        </UiButton>
      </template>
    </UiModal>
  </div>
</template>

<script setup lang="ts">
import type { User, CreateUserDto } from '~/types/user'
import UiButton from '~/components/ui/Button.vue'
import UiModal from '~/components/ui/Modal.vue'
import UserCard from '~/components/UserCard.vue'
import UserForm from '~/components/UserForm.vue'
import ThemeToggle from '~/components/ThemeToggle.vue'
import LoadingSpinner from '~/components/LoadingSpinner.vue'

const usersStore = useUsersStore()

// Modal states
const showModal = ref(false)
const showDeleteConfirm = ref(false)
const modalMode = ref<'create' | 'edit'>('create')
const selectedUser = ref<User | undefined>()
const userToDelete = ref<string>('')

// Fetch users on mount
onMounted(async () => {
  await usersStore.fetchUsers()
})

const refreshUsers = async () => {
  await usersStore.fetchUsers()
}

const openCreateModal = () => {
  modalMode.value = 'create'
  selectedUser.value = undefined
  showModal.value = true
}

const openEditModal = (user: User) => {
  modalMode.value = 'edit'
  selectedUser.value = user
  showModal.value = true
}

const closeModal = () => {
  showModal.value = false
  selectedUser.value = undefined
}

const handleSubmit = async (data: CreateUserDto) => {
  let success = false

  if (modalMode.value === 'create') {
    success = await usersStore.createUser(data)
  } else if (selectedUser.value) {
    success = await usersStore.updateUser(selectedUser.value.id, data)
  }

  if (success) {
    closeModal()
  }
}

const handleDelete = (id: string) => {
  userToDelete.value = id
  showDeleteConfirm.value = true
}

const confirmDelete = async () => {
  const success = await usersStore.deleteUser(userToDelete.value)
  if (success) {
    showDeleteConfirm.value = false
    userToDelete.value = ''
  }
}

// SEO
useHead({
  title: 'Gestion des Utilisateurs - Fullstack App',
  meta: [
    {
      name: 'description',
      content: 'Application de gestion des utilisateurs avec Nuxt 3, NestJS et Firebase',
    },
  ],
})
</script>
