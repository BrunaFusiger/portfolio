<script setup lang="ts">
import { nuxtImgRasterDefaults } from '~/utils/nuxtImgRasterDefaults'

withDefaults(
  defineProps<{
    src: string
    alt: string
    sizes: string
    loading?: 'lazy' | 'eager'
  }>(),
  { loading: 'lazy' },
)
</script>

<template>
  <BaseFrame>
    <NuxtImg
      :src="src"
      :alt="alt"
      v-bind="nuxtImgRasterDefaults"
      class="absolute inset-0 size-full object-cover"
      :sizes="sizes"
      :loading="loading"
    />
    <slot />
  </BaseFrame>
</template>
