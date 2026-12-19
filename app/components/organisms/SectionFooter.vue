<script setup lang="ts">
const year = new Date().getFullYear()
</script>

<template>
  <SectionBase variant="wide" :space="false" class="relative">
    <div>
      <div class="flex flex-col items-center gap-6 py-24 md:gap-12 md:pt-16 xl:pt-24">
        <BaseQuote class="relative z-10 w-full" text="Design is like a box of chocolates: you never know what you'll find, but if you're lucky, it's a memorable surprise." />
        <div class="flex w-full max-w-[1120px] flex-col items-center">
          <div class="relative w-full shrink-0">
            <LazyFooterBenchSvg hydrate-on-idle class="relative z-0 w-full" />
          </div>
          <p
            class="relative z-10 w-full shrink-0 pb-6 pt-4 text-center font-body text-muted text-sm md:pt-2"
          >
            © {{ year }} - Bruna Fusiger. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  </SectionBase>
</template>
