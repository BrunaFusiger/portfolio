<script setup lang="ts">
const BACK_MESSAGES = [
  'You found the back end.',
  'Still the back end.',
  'You’d be great at QA.',
] as const

const isFlipped = ref(false)
const flipCount = ref(0)

const message = computed(() => BACK_MESSAGES[Math.max(flipCount.value - 1, 0) % BACK_MESSAGES.length])

function showBack() {
  if (isFlipped.value) return
  flipCount.value += 1
  isFlipped.value = true
}

function showFront() {
  isFlipped.value = false
}

function toggle() {
  if (isFlipped.value) showFront()
  else showBack()
}

function onPointerEnter(event: PointerEvent) {
  if (event.pointerType === 'mouse') showBack()
}

function onPointerLeave(event: PointerEvent) {
  if (event.pointerType === 'mouse') showFront()
}
</script>

<template>
  <div>
    <button
      type="button"
      class="block size-full cursor-pointer appearance-none rounded-2xl border-0 bg-transparent p-0 outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-4"
      aria-label="Flip the photo of Bruna Fusiger"
      :aria-pressed="isFlipped"
      @click="toggle"
      @pointerenter="onPointerEnter"
      @pointerleave="onPointerLeave"
    >
      <BaseFlipCard class="size-full" :flipped="isFlipped">
        <template #front>
          <BaseFramedImage
            class="size-full"
            src="/media/profile-picture.webp"
            alt="Bruna Fusiger"
            sizes="180px"
            loading="eager"
          />
        </template>
        <template #back>
          <BaseFrame class="@container size-full">
            <span class="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-brand p-2 @[140px]:gap-4 @[140px]:p-3 text-center">
              <BaseDrawnIcon name="smiley" class="size-12 text-white @[140px]:size-20" />
              <span class="text-balance font-heading text-xs font-semibold leading-4 text-white" v-text="message" />
            </span>
          </BaseFrame>
        </template>
      </BaseFlipCard>
    </button>
    <p class="sr-only" aria-live="polite">{{ isFlipped ? message : '' }}</p>
  </div>
</template>
