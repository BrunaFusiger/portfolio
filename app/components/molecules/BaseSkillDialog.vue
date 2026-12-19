<script setup lang="ts">
import { nuxtImgRasterDefaults } from '~/utils/nuxtImgRasterDefaults'

defineProps<{
  image: string
  imageAlt: string
  side: 'above' | 'below'
}>()
</script>

<template>
  <div class="relative aspect-[4/3] w-full">
    <NuxtImg
      :src="image"
      :alt="imageAlt"
      v-bind="nuxtImgRasterDefaults"
      class="absolute inset-0 size-full object-contain drop-shadow-xl"
      :class="side === 'above' ? 'object-bottom' : 'object-top'"
      sizes="100vw md:444px"
      loading="eager"
    />
  </div>
</template>
