<template>
  <div>
    <NuxtPage />
    <UiToast />
  </div>
</template>

<script setup lang="ts">
import UiToast from '~/components/ui/Toast.vue'

const { initTheme } = useTheme()

// Initialize theme on mount
onMounted(() => {
  initTheme()
})
</script>
