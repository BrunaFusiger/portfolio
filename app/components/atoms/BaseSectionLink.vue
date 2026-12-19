<script setup lang="ts">
defineProps<{
  to: string
  label: string
  ariaLabel?: string
  external?: boolean
}>()
</script>

<template>
  <NuxtLink
    :to="to"
    :external="external"
    :target="external ? '_blank' : undefined"
    :aria-label="ariaLabel"
    class="inline-flex min-h-6 shrink-0 items-center rounded-sm text-right font-heading text-sm text-muted no-underline hover:text-default hover:underline focus-visible:ring-2 focus-visible:ring-[var(--color-text-brand)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-surface-background)]"
  >
    <span class="min-w-0 [overflow-wrap:anywhere]">{{ label }}</span>
  </NuxtLink>
</template>
