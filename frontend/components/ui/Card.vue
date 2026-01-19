<template>
  <div :class="cardClasses">
    <div v-if="$slots.header" class="border-b border-gray-200 dark:border-dark-border pb-4 mb-4">
      <slot name="header" />
    </div>
    
    <div class="card-body">
      <slot />
    </div>
    
    <div v-if="$slots.footer" class="border-t border-gray-200 dark:border-dark-border pt-4 mt-4">
      <slot name="footer" />
    </div>
  </div>
</template>

<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    hover?: boolean
    padding?: 'none' | 'sm' | 'md' | 'lg'
  }>(),
  {
    hover: false,
    padding: 'md',
  }
)

const cardClasses = computed(() => {
  const base = 'card'
  const hoverClass = props.hover ? 'hover:shadow-xl hover:-translate-y-1 cursor-pointer' : ''
  
  const paddings = {
    none: 'p-0',
    sm: 'p-3',
    md: 'p-6',
    lg: 'p-8',
  }

  return `${base} ${hoverClass} ${paddings[props.padding]}`
})
</script>
