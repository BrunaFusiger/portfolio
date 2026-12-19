<script setup lang="ts">
import { nuxtImgRasterDefaults } from '~/utils/nuxtImgRasterDefaults'

const props = defineProps<{
  src: string
  alt: string
  tooltip?: string
}>()

const isLgUp = useMediaQuery('(min-width: 1024px)', { defaultValue: false })

const mouseX = ref(0)
const mouseY = ref(0)
const isHovering = ref(false)
const tooltipId = useId()

const hasTooltip = computed(() => isLgUp.value && !!props.tooltip)

watch(isLgUp, (lg) => {
  if (!lg) isHovering.value = false
})

function onMove(e: MouseEvent) {
  if (!hasTooltip.value) return
  mouseX.value = e.clientX
  mouseY.value = e.clientY
}

function onMouseEnter() {
  if (!hasTooltip.value) return
  isHovering.value = true
}

function onMouseLeave() {
  isHovering.value = false
}
</script>

<template>
  <figure
    class="m-0 flex w-[84px] flex-col rounded-xl bg-white p-1 shadow-[3px_4px_20px_0px_rgba(0,0,0,0.25)] md:w-[128px] md:rounded-2xl md:p-1.5"
    role="img"
    :aria-label="alt"
    :aria-describedby="hasTooltip ? tooltipId : undefined"
    @mouseenter="onMouseEnter"
    @mouseleave="onMouseLeave"
    @mousemove="onMove"
  >
    <NuxtImg
      :src="src"
      :alt="alt"
      v-bind="nuxtImgRasterDefaults"
      class="aspect-[7/8] w-full rounded-lg bg-neutral-100 object-cover pointer-events-none select-none md:rounded-[10px]"
      sizes="(max-width:767px) 84px, 128px"
      loading="lazy"
    />
    <BaseCursorTooltip
      v-if="hasTooltip && tooltip"
      :id="tooltipId"
      :visible="isHovering"
      :x="mouseX"
      :y="mouseY"
      :label="tooltip"
    />
  </figure>
</template>
