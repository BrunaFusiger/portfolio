const HOLD_MS = 450
const STRIKE_MS = 450
const LETTER_MS = 45
const DOT_MS = 140

export function useHeadlineIntro(typedText: string) {
  const reducedMotion = useReducedMotion()
  const isStruck = ref(false)
  const isTyping = ref(false)
  const typedCount = ref(0)
  const hasDot = ref(false)

  const typed = computed(() => typedText.slice(0, typedCount.value))
  const untyped = computed(() => typedText.slice(typedCount.value))

  let timer: ReturnType<typeof setTimeout> | undefined

  function after(delay: number, step: () => void) {
    timer = setTimeout(step, delay)
  }

  function strike() {
    isStruck.value = true
    after(STRIKE_MS, startTyping)
  }

  function startTyping() {
    isTyping.value = true
    typeLetter()
  }

  function typeLetter() {
    typedCount.value += 1
    if (typedCount.value < typedText.length) after(LETTER_MS, typeLetter)
    else after(DOT_MS, addDot)
  }

  function addDot() {
    isTyping.value = false
    hasDot.value = true
  }

  function showFinalState() {
    isStruck.value = true
    typedCount.value = typedText.length
    hasDot.value = true
  }

  onMounted(() => {
    if (reducedMotion.value) showFinalState()
    else after(HOLD_MS, strike)
  })

  onBeforeUnmount(() => clearTimeout(timer))

  return { isStruck, isTyping, typed, untyped, hasDot }
}
