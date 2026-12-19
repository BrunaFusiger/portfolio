<script setup lang="ts">
import { nuxtImgRasterDefaults } from '~/utils/nuxtImgRasterDefaults'

interface ScrollytellingItem {
  title: string
  label: string
  image: string
}

const props = defineProps<{
  items: ScrollytellingItem[]
}>()

const sectionRefs = ref<(HTMLElement | null)[]>([])
const stickyImageEl = ref<HTMLElement | null>(null)
const activeIndex = ref(0)
const reducedMotion = useReducedMotion()

let observer: IntersectionObserver | null = null
let rafScroll = 0

function setSectionRef(el: Element | ComponentPublicInstance | null, i: number) {
  const node = el && '$el' in el ? (el.$el as HTMLElement) : (el as HTMLElement | null)
  sectionRefs.value[i] = node
}

/** Closest section center to the center of the sticky image. */
function updateActiveSection() {
  if (!import.meta.client) return
  const els = sectionRefs.value
  const image = stickyImageEl.value
  if (!image || !els.some(Boolean)) return

  const imageRect = image.getBoundingClientRect()
  const midY = imageRect.top + imageRect.height / 2
  let bestIdx = 0
  let bestDist = Number.POSITIVE_INFINITY

  els.forEach((el, i) => {
    if (!el) return
    const r = el.getBoundingClientRect()
    const sectionMid = r.top + r.height / 2
    const dist = Math.abs(sectionMid - midY)
    if (dist < bestDist) {
      bestDist = dist
      bestIdx = i
    }
  })

  activeIndex.value = bestIdx
}

function onScrollOrResize() {
  cancelAnimationFrame(rafScroll)
  rafScroll = requestAnimationFrame(() => {
    updateActiveSection()
  })
}

function setupObservers() {
  if (!import.meta.client || !props.items.length) return

  observer?.disconnect()
  observer = new IntersectionObserver(
    () => onScrollOrResize(),
    {
      root: null,
      rootMargin: '-35% 0px -35% 0px',
      threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1],
    },
  )

  nextTick(() => {
    sectionRefs.value.forEach((el) => {
      if (el) observer?.observe(el)
    })
    updateActiveSection()
  })
}

onMounted(() => {
  setupObservers()
  window.addEventListener('scroll', onScrollOrResize, { passive: true })
  window.addEventListener('resize', onScrollOrResize, { passive: true })
})

watch(
  () => props.items,
  () => {
    sectionRefs.value = []
    nextTick(() => {
      setupObservers()
      onScrollOrResize()
    })
  },
  { deep: true },
)

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScrollOrResize)
  window.removeEventListener('resize', onScrollOrResize)
  cancelAnimationFrame(rafScroll)
  observer?.disconnect()
  observer = null
})
</script>

<template>
  <!-- sm: small detail image above copy; 2 columns when width allows, single column when tight -->
  <div
    class="grid grid-cols-1 gap-y-16 min-[380px]:grid-cols-2 min-[380px]:gap-x-4 min-[380px]:gap-y-10 md:hidden"
  >
    <div
      v-for="(item, i) in items"
      :key="i"
      class="flex min-w-0 flex-col gap-1"
    >
      <NuxtImg
        :src="item.image"
        :alt="item.title"
        v-bind="nuxtImgRasterDefaults"
        width="56"
        height="56"
        sizes="56px"
        densities="x1 x2"
        class="size-8 shrink-0 object-contain self-start opacity-90"
      />
      <div class="flex flex-col gap-2">
        <p
          class="font-heading font-semibold text-muted text-base leading-6 md:text-lg md:leading-7 xl:text-2xl xl:leading-7"
        >
          {{ item.title }}
        </p>
        <p
          class="case-study-prose"
        >
          {{ item.label }}
        </p>
      </div>
    </div>
  </div>

  <!-- md+: two columns, sticky image pinned at top while text scrolls -->
  <div
    class="hidden w-full md:grid md:grid-cols-2 md:items-stretch md:gap-8 lg:gap-10"
  >
    <div class="min-w-0 flex flex-col">
      <section
        v-for="(item, i) in items"
        :key="i"
        :ref="(el) => setSectionRef(el, i)"
        class="flex items-center scroll-mt-8 min-h-[min(30vh,14rem)]"
        :aria-current="activeIndex === i || undefined"
      >
        <div
          class="flex max-w-prose flex-col gap-2 transition-opacity duration-300 ease-out"
          :class="activeIndex === i ? 'opacity-100' : 'opacity-[0.38]'"
        >
          <p
            class="font-heading font-semibold text-muted text-base leading-6 md:text-lg md:leading-7 xl:text-2xl xl:leading-7"
          >
            {{ item.title }}
          </p>
          <p
            class="case-study-prose"
          >
            {{ item.label }}
          </p>
        </div>
      </section>
    </div>

    <div class="relative min-h-0 min-w-0 self-stretch">
      <div
        class="sticky top-[calc(50vh-min(15vh,7rem))] flex h-[min(30vh,14rem)] w-full items-center justify-end"
      >
        <div
          ref="stickyImageEl"
          class="relative aspect-square h-full max-h-[140px] xl:max-h-[180px]"
        >
          <NuxtImg
            v-for="(item, i) in items"
            :key="`${item.image}-${i}`"
            :src="item.image"
            :alt="item.title"
            v-bind="nuxtImgRasterDefaults"
            width="180"
            height="180"
            sizes="140px xl:180px"
            class="absolute inset-0 size-full object-contain transition-opacity ease-out"
            :class="[
              activeIndex === i ? 'z-10 opacity-100' : 'z-0 opacity-0',
              reducedMotion ? '' : 'duration-500',
            ]"
            :aria-hidden="activeIndex !== i"
          />
        </div>
      </div>
    </div>
  </div>
</template>
