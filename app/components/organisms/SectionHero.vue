<script setup lang="ts">
const mountainStarted = ref(false)
const { isStruck, isTyping, typed, untyped, hasDot } = useHeadlineIntro('pull request')

onMounted(() => {
  mountainStarted.value = true
})
</script>

<template>
  <section
    class="section-outer flex min-h-[calc(100svh-var(--site-header-h,5.5rem))] flex-col justify-center pb-12 pt-6 md:pb-16"
    aria-labelledby="hero-title"
  >
    <div class="section-grid w-full">
      <div class="col-main flex flex-col gap-10">
        <h1
          id="hero-title"
          class="font-heading text-[44px] font-black leading-[48px] tracking-[-0.02em] text-default sm:text-[64px] sm:leading-[68px] md:text-[80px] md:leading-[84px] xl:text-[96px] xl:leading-[100px]"
        >
          <span class="sr-only">My handoff is a pull request, not a Figma file.</span>
          <span aria-hidden="true">
            <span class="block">My handoff</span>
            <span class="block">is a <BaseStruckText text="Figma file" :struck="isStruck" /></span>
            <span class="block whitespace-nowrap">
              <span class="relative">{{ typed }}<span v-if="isTyping" class="absolute left-full top-[14%] h-[72%] w-1 bg-brand" /></span>
              <span class="invisible motion-reduce:visible">{{ untyped }}</span>
              <span
                class="inline-block origin-bottom transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:scale-100 motion-reduce:opacity-100 motion-reduce:transition-none"
                :class="hasDot ? 'scale-100 opacity-100' : 'scale-0 opacity-0'"
              >.</span>
            </span>
          </span>
        </h1>

        <div class="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <p class="font-body text-lg leading-7 text-muted md:max-w-[280px] md:text-xl md:leading-8">
            I’m a design engineer in Zurich. I design digital products, from research and prototyping through to implementation.
          </p>

          <div class="relative h-[260px] w-full max-w-[420px] md:-mt-16 md:h-[340px] md:w-[420px]">
            <HeroMountainSvg
              class="absolute bottom-0 right-0 !w-[82%] text-brand"
              :started="mountainStarted"
              aria-hidden="true"
            />
            <BaseFlipPortrait class="absolute bottom-0 left-0 aspect-[7/8] w-[42%]" />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
