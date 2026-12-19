<script setup lang="ts">
import { nuxtImgRasterDefaults } from '~/utils/nuxtImgRasterDefaults'
</script>

<template>
  <div class="relative w-[216px] shrink-0">
    <NuxtImg
      src="/media/illustrations/hanging-doors.png"
      alt=""
      aria-hidden="true"
      v-bind="nuxtImgRasterDefaults"
      :width="216"
      :height="79"
      sizes="216px"
      densities="x1 x2"
      loading="lazy"
      class="aspect-[864/317] w-full"
    />
  </div>
</template>
