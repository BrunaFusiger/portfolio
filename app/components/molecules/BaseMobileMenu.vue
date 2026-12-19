<script setup lang="ts">
import { CONTACT_EMAIL, LINKEDIN_URL, X_URL } from '~/constants/social'
import { PRIMARY_NAV_ITEMS } from '~/constants/site-nav'
import type { GsapTimeline } from '~/composables/useGsap'

const { loadGsap } = useGsap()
const { copied: emailCopied, copy } = useClipboardCopy()
const reducedMotion = useReducedMotion()

defineProps<{ open: boolean }>()
const emit = defineEmits<{ close: [] }>()

const menuRef = ref<HTMLDivElement | null>(null)
const contentRefs = ref<(HTMLElement | null)[]>([])
const checkRef = ref<HTMLSpanElement | null>(null)

const closeButtonRef = ref<HTMLButtonElement | null>(null)
const isRevealed = ref(false)

let menuTl: GsapTimeline | null = null
let previouslyFocused: HTMLElement | null = null

function setContentRef(i: number) {
  return (el: Element | ComponentPublicInstance | null) => {
    contentRefs.value[i] = unwrapElement(el)
  }
}

async function playOpen() {
  if (reducedMotion.value) {
    isRevealed.value = true
    return
  }
  const { gsap } = await loadGsap()
  if (!menuRef.value) return

  const groups = contentRefs.value.filter(Boolean) as HTMLElement[]

  const tl = gsap.timeline()
  menuTl = tl

  tl.fromTo(
    menuRef.value,
    { opacity: 0 },
    { opacity: 1, duration: 0.4, ease: 'power2.out' },
    0,
  )

  tl.fromTo(
    groups,
    { y: 30, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: 'power3.out' },
    0.15,
  )
  isRevealed.value = true
}

async function playClose() {
  if (!menuRef.value) return
  if (reducedMotion.value) {
    closeForNavigation()
    return
  }
  const { gsap } = await loadGsap()
  menuTl?.kill()

  const groups = contentRefs.value.filter(Boolean) as HTMLElement[]

  const tl = gsap.timeline({
    onComplete: () => {
      document.body.style.overflow = ''
      emit('close')
    },
  })
  menuTl = tl

  tl.to(groups, {
    y: 20,
    opacity: 0,
    duration: 0.25,
    stagger: 0.02,
    ease: 'power2.in',
  })

  tl.to(menuRef.value, { opacity: 0, duration: 0.3, ease: 'power2.in' }, 0.1)
}

/**
 * Used by the in-menu nav links: NuxtLink fires the route change immediately,
 * so the menu must get out of the way without the ~550ms staggered animation
 * that would otherwise cover the new page. The X button still uses playClose().
 */
function closeForNavigation() {
  menuTl?.kill()
  menuTl = null
  document.body.style.overflow = ''
  emit('close')
}

function focusableElements() {
  return [...(menuRef.value?.querySelectorAll<HTMLElement>('a[href], button') ?? [])]
}

function keepFocusInside(event: KeyboardEvent) {
  const elements = focusableElements()
  const first = elements[0]
  const last = elements.at(-1)
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault()
    last?.focus()
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault()
    first?.focus()
  }
}

onMounted(() => {
  previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null
  document.body.style.overflow = 'hidden'
  closeButtonRef.value?.focus({ preventScroll: true })
  playOpen().catch(() => {
    isRevealed.value = true
  })
})

async function copyEmail() {
  await copy(CONTACT_EMAIL)
  await nextTick()
  if (!checkRef.value) return
  const { gsap } = await loadGsap()
  gsap.fromTo(
    checkRef.value,
    { scale: 0.5, opacity: 0 },
    { scale: 1, opacity: 1, duration: 0.35, ease: 'back.out(3)' },
  )
}

onBeforeUnmount(() => {
  menuTl?.kill()
  document.body.style.overflow = ''
  previouslyFocused?.focus({ preventScroll: true })
})
</script>

<template>
  <Teleport to="body">
    <div
      v-if="open"
      ref="menuRef"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      :class="isRevealed ? '' : 'opacity-0'"
      class="fixed inset-0 z-[100] bg-surface-background font-heading flex flex-col min-h-0 h-[100dvh] max-h-[100dvh] overflow-y-auto overscroll-y-contain pl-[max(1.5rem,env(safe-area-inset-left))] pr-[max(1.5rem,env(safe-area-inset-right))] pt-[env(safe-area-inset-top,0px)] pb-[max(1.5rem,calc(env(safe-area-inset-bottom)+1.25rem))] xl:pl-[max(2.5rem,env(safe-area-inset-left))] xl:pr-[max(2.5rem,env(safe-area-inset-right))]"
      @keydown.esc="playClose()"
      @keydown.tab="keepFocusInside"
    >
      <div
        class="flex flex-col flex-1 min-h-0 justify-between gap-[clamp(0.5rem,2.5dvh,1.5rem)] pb-6"
      >
        <!-- Header — Logo + Close (no bottom animation) -->
        <div class="flex shrink-0 items-center justify-between py-8 lg:py-4">
          <NuxtLink to="/" class="shrink-0" @click="closeForNavigation()">
            <BaseLogo />
          </NuxtLink>

          <button
            ref="closeButtonRef"
            type="button"
            class="w-10 h-8 rounded-sm focus-visible:ring-2 focus-visible:ring-red-500 flex items-center justify-center cursor-pointer border-0 bg-transparent outline-none appearance-none p-0 overflow-hidden"
            aria-label="Close menu"
            @click="playClose()"
          >
            <span class="i-hugeicons-multiplication-sign size-8 text-default" aria-hidden="true" />
          </button>
        </div>

        <!-- Nav links — animate from bottom -->
        <div
          :ref="setContentRef(0)"
          class="flex shrink-0 flex-col items-end gap-[clamp(1rem,5dvh,2.5rem)]"
        >
          <NuxtLink
            v-for="item in PRIMARY_NAV_ITEMS"
            :key="item.key"
            :to="item.to"
            class="inline-flex items-center gap-4 rounded-sm font-heading font-extrabold text-[40px] leading-[48px] text-default hover:opacity-70 transition-opacity no-underline focus-visible:outline-2 focus-visible:outline-offset-3"
            @click="closeForNavigation()"
          >
            {{ item.label }}
            <BaseDrawnIcon :name="item.icon" class="size-14 text-brand" />
          </NuxtLink>
        </div>

        <!-- Socials — animate from bottom -->
        <div :ref="setContentRef(1)" class="flex shrink-0 items-center justify-between gap-2">
          <button
            type="button"
            class="inline-grid min-h-8 cursor-pointer appearance-none items-center justify-items-start whitespace-nowrap rounded-sm border-0 bg-transparent p-0 font-heading text-sm text-default transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-3 min-[360px]:text-base"
            :aria-label="emailCopied ? 'Email copied' : 'Copy email address'"
            @click="copyEmail"
          >
            <span class="[grid-area:1/1]" :class="emailCopied ? 'invisible' : ''">{{ CONTACT_EMAIL }}</span>
            <span v-if="emailCopied" ref="checkRef" class="[grid-area:1/1]">Copied!</span>
          </button>
          <a
            :href="LINKEDIN_URL"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex min-h-8 items-center whitespace-nowrap rounded-sm font-heading text-sm text-default no-underline transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-3 min-[360px]:text-base"
          >LinkedIn</a>
          <a
            :href="X_URL"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex min-h-8 items-center whitespace-nowrap rounded-sm font-heading text-sm text-default no-underline transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-3 min-[360px]:text-base"
          >X</a>
        </div>
      </div>
    </div>
  </Teleport>
</template>
