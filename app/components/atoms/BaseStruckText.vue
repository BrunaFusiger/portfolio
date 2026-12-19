<script setup lang="ts">
defineProps<{ text: string; struck: boolean }>()
</script>

<template>
  <span
    class="relative inline-block whitespace-nowrap transition-colors duration-450 ease-out motion-reduce:transition-none"
    :class="struck ? 'text-neutral-400' : 'text-default'"
  >
    {{ text }}
    <img
      src="/media/illustrations/strike.webp"
      alt=""
      width="1200"
      height="58"
      class="absolute left-[-3%] top-[56%] h-auto w-[106%] max-w-none -translate-y-1/2 -rotate-2 transition-[clip-path] duration-450 ease-out motion-reduce:transition-none"
      :class="struck ? '[clip-path:inset(-50%_0_-50%_0)]' : '[clip-path:inset(-50%_100%_-50%_0)]'"
    >
  </span>
</template>
