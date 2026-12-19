<script setup lang="ts">
import { newestGardenItems } from '~/constants/garden-data'
import { FLOWER_HEIGHT, PINNED_PETALS, petalPinPoint } from '~/utils/flower/flowerShape'

const TILTS = ['-rotate-3', 'rotate-5', '-rotate-4', 'rotate-7', '-rotate-5', 'rotate-3', '-rotate-7', 'rotate-4'] as const
const POP_DELAYS = ['delay-0', 'delay-75', 'delay-150', 'delay-225', 'delay-300', 'delay-375', 'delay-450', 'delay-525'] as const

const toPercent = (fraction: number) => `${Math.round(fraction * 10000) / 100}%`

const canvas = ref<HTMLCanvasElement | null>(null)
const { hasBloomed } = useDottedFlower(canvas)

const isTouchPhone = useMediaQuery('(hover: none) and (max-width: 767px)')
const namedSlug = ref<string | null>(null)

function showNameBeforeOpening(event: MouseEvent, slug: string) {
  const isKeyboardClick = event.detail === 0
  if (!isTouchPhone.value || isKeyboardClick || namedSlug.value === slug) return
  event.preventDefault()
  namedSlug.value = slug
}

const newestPosts = newestGardenItems(PINNED_PETALS.length)

const pins = PINNED_PETALS.flatMap((petal, index) => {
  const post = newestPosts[index]
  if (!post) return []
  const point = petalPinPoint(petal)
  return {
    post,
    tilt: TILTS[index % TILTS.length],
    delay: POP_DELAYS[index % POP_DELAYS.length],
    position: { left: toPercent(point.x), top: toPercent(point.y / FLOWER_HEIGHT) },
  }
})
</script>

<template>
  <div class="relative mx-auto aspect-[1/1.2] w-full max-w-[736px]">
    <canvas ref="canvas" class="absolute inset-0 size-full text-brand" aria-hidden="true" />
    <ul class="m-0 list-none p-0">
      <li
        v-for="pin in pins"
        :key="pin.post.slug"
        class="absolute w-[15.5%] md:w-[13.5%] -translate-1/2 hover:z-10 focus-within:z-10"
        :class="namedSlug === pin.post.slug && 'z-10'"
        :style="pin.position"
      >
        <div
          class="transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:transition-none"
          :class="[pin.delay, hasBloomed ? 'scale-100 opacity-100' : 'scale-0 opacity-0']"
        >
          <NuxtLink
            :to="`/garden/${pin.post.slug}`"
            class="group relative block rounded-lg no-underline md:rounded-xl outline-none transition-transform duration-300 ease-out hover:rotate-0 hover:scale-125 focus-visible:rotate-0 focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 motion-reduce:transition-none"
            :class="namedSlug === pin.post.slug ? 'rotate-0 scale-125' : pin.tilt"
            @click.capture="showNameBeforeOpening($event, pin.post.slug)"
          >
            <BaseFramedImage
              class="aspect-[7/8] w-full !rounded-lg !border-2 md:!rounded-xl md:!border-4"
              :src="pin.post.coverImage"
              :alt="pin.post.coverAlt"
              sizes="64px md:100px"
            />
            <NuxtImg
              src="/media/icons/pin.webp"
              alt=""
              width="20"
              height="20"
              class="absolute left-1/2 top-0 size-3 max-w-none -translate-1/2 md:size-4"
            />
            <span
              class="pointer-events-none absolute left-1/2 top-full mt-1.5 -translate-x-1/2 whitespace-nowrap rounded-full bg-white/90 px-2 font-heading text-xs leading-5 text-default transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none md:[@media(hover:none)]:opacity-100"
              :class="namedSlug === pin.post.slug ? 'opacity-100' : 'opacity-0'"
              v-text="pin.post.title"
            />
          </NuxtLink>
        </div>
      </li>
    </ul>
  </div>
</template>
