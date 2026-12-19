const PROXY_PATH = '/biruleibe'

export default defineNuxtPlugin((nuxtApp) => {
  const { publicKey, uiHost } = useRuntimeConfig().public.posthog
  if (!publicKey) return

  onNuxtReady(async () => {
    const { default: posthog } = await import('posthog-js')
    posthog.init(publicKey, { api_host: PROXY_PATH, ui_host: uiHost })

    const capturePageview = () => posthog.capture('$pageview')
    nuxtApp.hook('page:finish', () => {
      void nuxtApp.runWithContext(() => onNuxtReady(capturePageview))
    })
  })
})
