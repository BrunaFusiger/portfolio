<script setup lang="ts">
type DrawnIconName =
  | 'arrow-up-right'
  | 'briefcase'
  | 'briefcase-outline'
  | 'chevron-left'
  | 'copy'
  | 'edelweiss'
  | 'figma'
  | 'lightning-bolt'
  | 'location'
  | 'magnifying-glass'
  | 'mirror'
  | 'monitor'
  | 'person'
  | 'phone'
  | 'smiley'

const ICON_CLASSES: Record<DrawnIconName, string> = {
  'arrow-up-right': '[mask-image:url(/media/icons/arrow-up-right.webp)]',
  'briefcase': '[mask-image:url(/media/icons/briefcase.webp)]',
  'briefcase-outline': '[mask-image:url(/media/icons/briefcase-outline.webp)]',
  'chevron-left': '[mask-image:url(/media/icons/chevron-left.webp)]',
  'copy': '[mask-image:url(/media/icons/copy.webp)]',
  'edelweiss': '[mask-image:url(/media/icons/edelweiss.webp)]',
  'figma': '[mask-image:url(/media/icons/figma.webp)]',
  'lightning-bolt': '[mask-image:url(/media/icons/lightning-bolt.webp)]',
  'location': '[mask-image:url(/media/icons/location.webp)]',
  'magnifying-glass': '[mask-image:url(/media/icons/magnifying-glass.webp)]',
  'mirror': '[mask-image:url(/media/icons/mirror.webp)]',
  'monitor': '[mask-image:url(/media/icons/monitor.webp)]',
  'person': '[mask-image:url(/media/icons/person.webp)]',
  'phone': '[mask-image:url(/media/icons/phone.webp)]',
  'smiley': '[mask-image:url(/media/icons/smiley.webp)]',
}

defineProps<{ name: DrawnIconName }>()
</script>

<template>
  <span
    class="inline-block shrink-0 bg-current [mask-position:center] [mask-repeat:no-repeat] [mask-size:contain]"
    :class="ICON_CLASSES[name]"
    aria-hidden="true"
  />
</template>
