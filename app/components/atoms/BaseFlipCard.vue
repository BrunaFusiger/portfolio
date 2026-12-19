<script setup lang="ts">
defineProps<{ flipped: boolean }>()
</script>

<template>
  <span class="block [perspective:1000px]">
    <span
      class="pointer-events-none relative block size-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] [transform-style:preserve-3d] motion-reduce:transition-none"
      :class="flipped && '[transform:rotateY(180deg)]'"
    >
      <span class="absolute inset-0 block backface-hidden">
        <slot name="front" />
      </span>
      <span class="absolute inset-0 block backface-hidden [transform:rotateY(180deg)]">
        <slot name="back" />
      </span>
    </span>
  </span>
</template>
