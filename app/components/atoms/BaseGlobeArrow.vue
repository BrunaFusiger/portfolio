<script setup lang="ts">
defineProps<{
  direction: 'left' | 'right'
  label: string
  disabled: boolean
}>()
</script>

<template>
  <button
    type="button"
    class="group/arrow flex size-10 shrink-0 cursor-pointer appearance-none items-center justify-center rounded-full border-0 bg-transparent p-0 outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2"
    :class="disabled && 'pointer-events-none opacity-25'"
    :aria-disabled="disabled"
    :aria-label="label"
  >
    <span :class="direction === 'right' && '-scale-x-100'">
      <BaseDrawnIcon
        name="chevron-left"
        class="block size-7 text-brand transition-transform duration-200 ease-out group-hover/arrow:-translate-x-1 motion-reduce:transition-none"
      />
    </span>
  </button>
</template>
