<script setup lang="ts">
defineProps<{ plain?: boolean }>()

defineSlots<{
  default(): unknown
  icon?(): unknown
}>()
</script>

<template>
  <span
    class="inline-flex items-center text-sm text-muted leading-6 whitespace-nowrap md:text-base"
    :class="plain ? 'gap-2 font-heading' : 'gap-1.5 rounded-full font-body bg-surface-subtle px-3 py-1'"
  >
    <span
      v-if="$slots.icon"
      class="inline-flex shrink-0 items-center text-current [&>span]:block"
      aria-hidden="true"
    >
      <slot name="icon" />
    </span>
    <span class="min-w-0">
      <slot />
    </span>
  </span>
</template>
