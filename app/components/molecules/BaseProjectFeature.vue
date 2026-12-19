<script setup lang="ts">
import type { WorkCard } from '~/constants/work-data'

defineProps<{ card: WorkCard }>()

const reducedMotion = useReducedMotion()
const isFlipped = ref(false)

function onPointerEnter(event: PointerEvent) {
  if (event.pointerType === 'mouse') isFlipped.value = true
}

function onFocus(event: FocusEvent) {
  if (event.target instanceof HTMLElement && event.target.matches(':focus-visible')) isFlipped.value = true
}

function showFront() {
  isFlipped.value = false
}
</script>

<template>
  <NuxtLink
    :to="card.to"
    class="flex flex-col gap-5 rounded-2xl no-underline outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-4"
    @pointerenter="onPointerEnter"
    @pointerleave="showFront"
    @focus="onFocus"
    @blur="showFront"
  >
    <BaseFlipCard class="aspect-[4/3]" :flipped="isFlipped">
      <template #front>
        <BaseFramedImage
          v-if="card.media.kind === 'photo'"
          class="size-full"
          :src="card.media.src"
          :alt="card.media.alt"
          sizes="100vw sm:352px"
        >
          <LazyBaseCardVideo
            v-if="card.media.video"
            class="absolute inset-0 size-full"
            :src="card.media.video"
          />
        </BaseFramedImage>
        <BaseFrame v-else class="size-full">
          <LazyBaseJitterLottie
            class="absolute inset-0 size-full"
            :src="card.media.src"
            :still="reducedMotion"
          />
        </BaseFrame>
      </template>
      <template #back>
        <BaseFrame class="@container size-full" aria-hidden="true">
          <span class="absolute inset-0 flex flex-col justify-between bg-brand p-4 text-white @[320px]:p-6">
            <span class="font-body text-base leading-6 @[320px]:text-lg" v-text="card.project" />
            <span
              class="text-balance font-heading text-lg font-bold leading-6 tracking-[-0.02em] @[320px]:text-2xl @[320px]:leading-[30px]"
              v-text="card.summary"
            />
          </span>
        </BaseFrame>
      </template>
    </BaseFlipCard>

    <div class="sr-only [@media(hover:none)]:not-sr-only">
      <h3 class="font-heading text-xl font-bold leading-7 text-default" v-text="card.project" />
      <p class="mt-1 font-body text-base leading-6 text-muted" v-text="card.summary" />
    </div>
  </NuxtLink>
</template>
