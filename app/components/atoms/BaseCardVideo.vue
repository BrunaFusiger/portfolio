<script setup lang="ts">
defineProps<{ src: string }>()

const reducedMotion = useReducedMotion()
const frameRef = ref<HTMLElement | null>(null)
const videoRef = ref<HTMLVideoElement | null>(null)
const inView = ref(false)
const hasBeenInView = ref(false)
const frameReady = ref(false)

const showVideo = computed(() => hasBeenInView.value && !reducedMotion.value)

useIntersectionObserver(
  frameRef,
  ([entry]) => {
    inView.value = entry?.isIntersecting ?? false
    if (inView.value) hasBeenInView.value = true
  },
  { rootMargin: '200px' },
)

function syncPlayback() {
  const video = videoRef.value
  if (!video) return
  video.muted = true
  if (inView.value) video.play().catch(() => {})
  else video.pause()
}

watch(showVideo, () => {
  frameReady.value = false
})

watch([inView, videoRef], syncPlayback, { flush: 'post' })
</script>

<template>
  <div ref="frameRef" aria-hidden="true">
    <video
      v-if="showVideo"
      ref="videoRef"
      :src="src"
      class="size-full object-cover transition-opacity duration-300"
      :class="frameReady ? 'opacity-100' : 'opacity-0'"
      muted
      loop
      playsinline
      preload="auto"
      tabindex="-1"
      @loadeddata="frameReady = true"
    />
  </div>
</template>
