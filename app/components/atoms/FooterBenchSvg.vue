<script setup lang="ts">
const route = useRoute()

const hovered = ref(false)
const focusedWithin = ref(false)
const isMdUp = useMediaQuery('(min-width: 768px)', { defaultValue: false })
/** Skip the 450ms close animation after navigating to a case study. */
const benchNavigateClosing = ref(false)

const benchRef = ref<HTMLElement | null>(null)
const isBenchInView = ref(false)

useIntersectionObserver(
  benchRef,
  ([entry]) => {
    isBenchInView.value = entry?.isIntersecting ?? false
  },
  { threshold: 0.6 },
)

const showOpen = computed(() => {
  if (!isMdUp.value) return isBenchInView.value
  return hovered.value || focusedWithin.value
})

const { lid, isOpened } = useGiftLid(showOpen, isBenchInView)

const hitZoneRef = ref<HTMLElement | null>(null)
const backtopRootRef = ref<HTMLElement | null>(null)

/** Keep bench "open" while moving between box hit area and pin/link (they are separate layers). */
function onHitMouseLeave(e: MouseEvent) {
  const next = e.relatedTarget
  if (next instanceof Node && backtopRootRef.value?.contains(next)) return
  hovered.value = false
}

function onBacktopMouseEnter() {
  hovered.value = true
}

function onBacktopMouseLeave(e: MouseEvent) {
  const next = e.relatedTarget
  if (next instanceof Node && hitZoneRef.value?.contains(next)) return
  hovered.value = false
}

function onHitFocusOut(e: FocusEvent) {
  const root = e.currentTarget as HTMLElement
  const next = e.relatedTarget as Node | null
  if (next && root.contains(next)) return
  if (next && backtopRootRef.value?.contains(next)) return
  focusedWithin.value = false
}

function onBacktopFocusIn() {
  focusedWithin.value = true
}

function onBacktopFocusOut(e: FocusEvent) {
  const root = e.currentTarget as HTMLElement
  const next = e.relatedTarget as Node | null
  if (next && root.contains(next)) return
  if (next && hitZoneRef.value?.contains(next)) return
  focusedWithin.value = false
}

/**
 * Random slug for `NuxtLink` href / prefetch. Desktop: repicked when the bench opens (`showOpen`).
 * Mobile: the box opens when the bench scrolls into view — primary click draws a fresh slug below md.
 */
const pickedSlug = ref<string | null>(null)
const benchLuckTargetSlug = useBenchLuckRevealTargetSlug()

onMounted(() => {
  pickedSlug.value = pickRandomUnvisitedSlug()
})

watch(showOpen, (open) => {
  if (import.meta.server) return
  if (open) {
    benchNavigateClosing.value = false
    pickedSlug.value = pickRandomUnvisitedSlug()
  }
})

function scheduleLuckRevealFailsafe() {
  clearLuckRevealFailsafe()
  luckRevealFailsafeTimer = setTimeout(() => {
    luckRevealFailsafeTimer = null
    benchLuckTargetSlug.value = null
  }, LUCK_REVEAL_FAILSAFE_MS)
}

function clearLuckRevealFailsafe() {
  if (luckRevealFailsafeTimer) {
    clearTimeout(luckRevealFailsafeTimer)
    luckRevealFailsafeTimer = null
  }
}

async function awaitMinLuckRevealVisible() {
  const start = luckRevealStartedAt.value
  if (start == null) return
  const minMs = prefersReducedMotion.value
    ? LUCK_REVEAL_REDUCED_MIN_VISIBLE_MS
    : LUCK_REVEAL_MS
  const elapsed = performance.now() - start
  if (elapsed < minMs)
    await new Promise<void>((r) => setTimeout(r, minMs - elapsed))
}

watch(benchLuckTargetSlug, async (target) => {
  if (target !== null) return
  if (!luckRevealActive.value) return
  clearLuckRevealFailsafe()
  luckNavigationStarted.value = false
  await awaitMinLuckRevealVisible()
  luckRevealStartedAt.value = null
  await nextTick()
  await new Promise<void>((resolve) => {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => resolve())
    })
  })
  luckRevealActive.value = false
})

/** If the user leaves the target case (e.g. back) while the overlay is up, don’t leave stale state. */
watch(
  () => route.params.slug,
  (paramSlug) => {
    const t = benchLuckTargetSlug.value
    if (t == null || !luckRevealActive.value || !luckNavigationStarted.value) return
    if (paramSlug !== t) {
      clearLuckRevealFailsafe()
      benchLuckTargetSlug.value = null
      luckRevealStartedAt.value = null
      luckRevealActive.value = false
      luckNavigationStarted.value = false
    }
  },
)

/** Primary click: same slug as `href` / prefetch; overlay hides when work page clears `benchLuckTargetSlug`. */
function onBenchCaseStudyClick(e: MouseEvent) {
  if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
  if (luckRevealActive.value) return
  e.preventDefault()
  if (isMdUp.value) benchNavigateClosing.value = true
  hovered.value = false
  focusedWithin.value = false
  tooltipVisible.value = false
  let slug: string
  if (!isMdUp.value) {
    slug = pickRandomUnvisitedSlug()
    pickedSlug.value = slug
  } else {
    slug = pickedSlug.value ?? pickRandomUnvisitedSlug()
    if (!pickedSlug.value) pickedSlug.value = slug
  }
  const path = `/work/${slug}`

  benchLuckTargetSlug.value = slug
  luckRevealActive.value = true
  luckRevealStartedAt.value = performance.now()
  luckNavigationStarted.value = false
  clearLuckRevealTimer()
  scheduleLuckRevealFailsafe()
  if (prefersReducedMotion.value) {
    luckRevealTimer = setTimeout(() => {
      luckRevealTimer = null
      luckNavigationStarted.value = true
      void Promise.resolve(navigateTo(path))
    }, LUCK_REVEAL_REDUCED_MS)
    return
  }
  luckRevealTimer = setTimeout(() => {
    luckRevealTimer = null
    luckNavigationStarted.value = true
    void navigateTo(path)
  }, LUCK_NAV_START_MS)
}

const tooltipX = ref(0)
const tooltipY = ref(0)
const tooltipVisible = ref(false)
const tooltipId = useId()
const mobileBenchTooltipId = useId()
const benchExpandablePanelId = useId()

const luckRevealActive = ref(false)
/** `performance.now()` when the overlay opened; used to keep it up through the candy + curtain timeline. */
const luckRevealStartedAt = ref<number | null>(null)
/** After true, `route.params.slug` !== target means user navigated away (e.g. back); clear overlay. */
const luckNavigationStarted = ref(false)
let luckRevealTimer: ReturnType<typeof setTimeout> | null = null
let luckRevealFailsafeTimer: ReturnType<typeof setTimeout> | null = null
const prefersReducedMotion = useReducedMotion()
/** CSS timeline for overlay (must match `BenchLuckRevealOverlay` prop). */
const LUCK_REVEAL_MS = 1900
/** Short hold when reduced motion so the screen doesn’t vanish instantly after fast navigation. */
const LUCK_REVEAL_REDUCED_MIN_VISIBLE_MS = 220
const LUCK_REVEAL_REDUCED_MS = 80
/** Short pause after the overlay starts, then navigate while it stays up so the next case can load under cover. */
const LUCK_NAV_START_MS = 450
/** If work page never clears the target (edge cases), force-dismiss overlay. */
const LUCK_REVEAL_FAILSAFE_MS = 8000

function clearLuckRevealTimer() {
  if (luckRevealTimer) {
    clearTimeout(luckRevealTimer)
    luckRevealTimer = null
  }
}

let tooltipMoveRaf = 0
let tooltipPendingX = 0
let tooltipPendingY = 0

function onBackTopPointerMove(e: MouseEvent) {
  tooltipPendingX = e.clientX
  tooltipPendingY = e.clientY
  if (tooltipMoveRaf) return
  tooltipMoveRaf = requestAnimationFrame(() => {
    tooltipMoveRaf = 0
    tooltipX.value = tooltipPendingX
    tooltipY.value = tooltipPendingY
  })
}

onBeforeUnmount(() => {
  clearLuckRevealTimer()
  clearLuckRevealFailsafe()
  luckRevealStartedAt.value = null
  if (luckRevealActive.value) benchLuckTargetSlug.value = null
  if (tooltipMoveRaf) {
    cancelAnimationFrame(tooltipMoveRaf)
    tooltipMoveRaf = 0
  }
})

function onBackTopPointerEnter(e: MouseEvent) {
  tooltipVisible.value = true
  tooltipX.value = e.clientX
  tooltipY.value = e.clientY
}

function onBackTopPointerLeave() {
  tooltipVisible.value = false
}

</script>

<template>
  <div>
    <BenchLuckRevealOverlay v-if="luckRevealActive" :duration-ms="LUCK_REVEAL_MS" />
    <div ref="benchRef" class="footer-bench-root relative aspect-[1652/832] w-full overflow-hidden">
    <span class="sr-only">Hand-drawn park bench illustration with a gift box sitting on it.</span>
    <BaseGiftBench class="pointer-events-none absolute inset-0 block size-full" :lid="lid" />

    <!-- Below md: pin + static balloon (BaseCursorTooltip styling), same copy as desktop; no hover. -->
    <div v-if="!isMdUp" class="footer-bench-mobile-cta">
      <div
        class="relative flex w-max -translate-x-1/2 flex-col items-center transition-[opacity,transform] ease-out motion-reduce:transition-none"
        :class="[
          benchNavigateClosing ? 'duration-0' : 'duration-[450ms]',
          showOpen && isOpened
            ? 'translate-y-0 opacity-100'
            : 'translate-y-3 opacity-0 motion-reduce:translate-y-0',
        ]"
      >
        <div
          :id="mobileBenchTooltipId"
          role="tooltip"
          class="footer-bench-mobile-tooltip pointer-events-none relative mb-2 rounded-lg border border-surface-subtle bg-surface-card px-2.5 py-1.5 text-center font-body text-xs font-medium leading-snug tracking-[-0.01em] text-default text-balance shadow-[0_4px_16px_rgba(0,0,0,0.08)] motion-reduce:transition-none sm:px-3"
        >
          <span class="block">Try your luck</span>
          <span
            aria-hidden="true"
            class="absolute left-1/2 top-full h-0 w-0 -translate-x-1/2 border-x-[6px] border-x-transparent border-t-[6px] border-t-[var(--color-surface-card)]"
          />
        </div>
        <NuxtLink
          v-if="pickedSlug"
          :to="`/work/${pickedSlug}`"
          class="footer-bench-mobile-link group flex min-h-11 min-w-11 cursor-pointer flex-col items-center gap-0 outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-text-brand)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-surface-background)]"
          aria-label="Try your luck"
          :aria-describedby="mobileBenchTooltipId"
          @click.capture="onBenchCaseStudyClick"
        >
          <span
            class="footer-bench-mobile-pin flex size-11 shrink-0 items-center justify-center rounded-full bg-brand text-white shadow-[0_10px_28px_-4px_rgba(230,48,34,0.55),0_6px_16px_-4px_rgba(0,0,0,0.2)] ring-2 ring-white/90 transition-[box-shadow,transform] duration-200 ease-out active:-translate-y-px active:shadow-[0_14px_36px_-4px_rgba(230,48,34,0.6),0_8px_20px_-4px_rgba(0,0,0,0.22)] motion-reduce:transition-none motion-reduce:active:translate-y-0"
            aria-hidden="true"
          >
            <span
              class="footer-bench-mobile-pin-icon i-hugeicons-cinnamon-roll size-6 shrink-0 text-white"
              aria-hidden="true"
            />
          </span>
          <span
            class="footer-bench-mobile-pin-stem h-5 w-[3px] shrink-0 rounded-full bg-brand shadow-[0_2px_8px_rgba(230,48,34,0.45)]"
            aria-hidden="true"
          />
        </NuxtLink>
      </div>
    </div>

    <!-- Hover / focus target: gift box only (1652×832 viewBox–aligned), not the full bench -->
    <button
      v-if="isMdUp"
      ref="hitZoneRef"
      type="button"
      :aria-expanded="showOpen"
      :aria-controls="benchExpandablePanelId"
      aria-label="Hand-drawn park bench illustration with a gift box sitting on it."
      class="footer-bench-hit m-0 cursor-pointer border-0 bg-transparent p-0 font-inherit text-inherit appearance-none outline-none md:focus-visible:ring-2 md:focus-visible:ring-[var(--color-text-brand)] md:focus-visible:ring-offset-2 md:focus-visible:ring-offset-[var(--color-surface-background)]"
      @mouseenter="hovered = true"
      @mouseleave="onHitMouseLeave"
      @focusin="focusedWithin = true"
      @focusout="onHitFocusOut"
    />

    <!-- md+: hover/focus hit zone + cursor tooltip -->
    <div
      v-if="isMdUp"
      :id="benchExpandablePanelId"
      ref="backtopRootRef"
      class="footer-bench-backtop"
      :class="showOpen ? 'pointer-events-auto' : 'pointer-events-none'"
      @mouseenter="onBacktopMouseEnter"
      @mouseleave="onBacktopMouseLeave"
      @focusin="onBacktopFocusIn"
      @focusout="onBacktopFocusOut"
    >
      <div
        class="relative -translate-x-1/2 transition-[opacity,transform] ease-out motion-reduce:transition-none"
        :class="[
          benchNavigateClosing ? 'duration-0' : 'duration-[450ms]',
          showOpen && isOpened
            ? 'translate-y-0 opacity-100'
            : 'translate-y-3 opacity-0 motion-reduce:translate-y-0',
        ]"
      >
        <NuxtLink
          v-if="pickedSlug"
          :to="`/work/${pickedSlug}`"
          class="group flex min-h-11 min-w-11 cursor-pointer flex-col items-center gap-0 outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-text-brand)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-surface-background)]"
          aria-label="Try your luck"
          :aria-describedby="tooltipVisible ? tooltipId : undefined"
          @click.capture="onBenchCaseStudyClick"
          @pointerenter="onBackTopPointerEnter"
          @pointerleave="onBackTopPointerLeave"
          @pointermove="onBackTopPointerMove"
        >
          <span
            class="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand text-white shadow-[0_10px_28px_-4px_rgba(230,48,34,0.55),0_6px_16px_-4px_rgba(0,0,0,0.2)] ring-2 ring-white/90 transition-[box-shadow,transform] duration-200 ease-out group-hover:-translate-y-px group-hover:shadow-[0_14px_36px_-4px_rgba(230,48,34,0.6),0_8px_20px_-4px_rgba(0,0,0,0.22)] motion-reduce:transition-none motion-reduce:group-hover:translate-y-0"
            aria-hidden="true"
          >
            <span
              class="i-hugeicons-cinnamon-roll size-6 shrink-0 text-white"
              aria-hidden="true"
            />
          </span>
          <span
            class="h-5 w-[3px] shrink-0 rounded-full bg-brand shadow-[0_2px_8px_rgba(230,48,34,0.45)]"
            aria-hidden="true"
          />
        </NuxtLink>
        <BaseCursorTooltip
          :id="tooltipId"
          :visible="tooltipVisible"
          :x="tooltipX"
          :y="tooltipY"
          label="Try your luck"
        />
      </div>
    </div>
    </div>
  </div>
</template>

<style scoped>
/* Hit zone aligned to gift / chocolate box in 1652×832 artwork (not full bench width). */
.footer-bench-hit {
  position: absolute;
  z-index: 15;
  box-sizing: border-box;
  top: 38%;
  left: 52%;
  width: 29%;
  height: 32%;
  background: transparent;
}

/* Only mounted when isMdUp; percentages are vs. bench wrapper (1652×832 viewBox). */
.footer-bench-backtop {
  position: absolute;
  z-index: 20;
  display: flex;
  width: 0;
  bottom: 47.5%;
  left: 61.3%;
}

.footer-bench-root {
  container-type: inline-size;
  container-name: footer-bench;
}

/* Tooltip width follows bench width so it is not clipped by overflow-hidden */
.footer-bench-mobile-tooltip {
  box-sizing: border-box;
  max-width: min(17.5rem, calc(100cqi - 1rem));
}

.footer-bench-mobile-cta {
  position: absolute;
  z-index: 20;
  display: flex;
  width: 0;
  bottom: 47.5%;
  left: 61.3%;
  flex-direction: column;
  align-items: flex-start;
}

/* Small phones: slightly smaller pin + sit higher; keep same horizontal anchor as larger mobile */
@media (max-width: 600px) {
  .footer-bench-mobile-link {
    min-height: 2.5rem;
    min-width: 2.5rem;
  }

  .footer-bench-mobile-pin {
    width: 2.5rem;
    height: 2.5rem;
  }

  .footer-bench-mobile-pin-icon {
    width: 1.375rem;
    height: 1.375rem;
  }

  .footer-bench-mobile-pin-stem {
    height: 1.125rem;
  }

  .footer-bench-mobile-tooltip {
    margin-bottom: 0.375rem;
    padding-left: 0.5rem;
    padding-right: 0.5rem;
    font-size: 0.6875rem;
    line-height: 1.25;
  }
}

@media (max-width: 500px) {
  .footer-bench-mobile-link {
    min-height: 2.125rem;
    min-width: 2.125rem;
  }

  .footer-bench-mobile-pin {
    width: 2.125rem;
    height: 2.125rem;
  }

  .footer-bench-mobile-pin-icon {
    width: 1.125rem;
    height: 1.125rem;
  }

  .footer-bench-mobile-pin-stem {
    height: 0.9375rem;
  }

  .footer-bench-mobile-tooltip {
    margin-bottom: 0.25rem;
    padding: 0.25rem 0.375rem;
    font-size: 0.625rem;
    line-height: 1.2;
  }
}
</style>
