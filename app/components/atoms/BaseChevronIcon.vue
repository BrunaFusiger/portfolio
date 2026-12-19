<script setup lang="ts">
withDefaults(
  defineProps<{
    direction?: 'left' | 'right'
  }>(),
  { direction: 'right' },
)
</script>

<template>
  <BaseDrawnIcon
    name="chevron-left"
    class="size-4 text-brand"
    :class="direction === 'right' && '-scale-x-100'"
  />
</template>
