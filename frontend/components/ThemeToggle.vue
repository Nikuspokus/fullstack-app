<template>
  <button
    class="p-2 rounded-lg bg-gray-200 dark:bg-dark-card hover:bg-gray-300 dark:hover:bg-gray-700 transition-all duration-200"
    @click="toggleTheme"
    :aria-label="`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`"
  >
    <span v-if="theme === 'light'" class="text-2xl">🌙</span>
    <span v-else class="text-2xl">☀️</span>
  </button>
</template>

<script setup lang="ts">
const { theme, toggleTheme } = useTheme()
</script>
