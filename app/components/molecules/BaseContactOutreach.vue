<script setup lang="ts">
import { CONTACT_EMAIL, LINKEDIN_URL } from '~/constants/social'

const { copied, copy } = useClipboardCopy()

async function onCopy() {
  await copy(CONTACT_EMAIL)
}
</script>

<template>
  <div class="flex w-full min-w-0 flex-col gap-4">
    <div class="flex w-full min-w-0 flex-wrap items-center gap-x-2 gap-y-2">
      <span class="font-heading text-sm text-default leading-6 break-all md:text-base md:leading-7">
        {{ CONTACT_EMAIL }}
      </span>
      <button
        type="button"
        class="inline-flex min-h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-sm border-0 bg-transparent px-1 font-heading text-sm text-link outline-none transition-opacity hover:opacity-85 appearance-none focus-visible:ring-2 focus-visible:ring-surface-brand focus-visible:ring-offset-2"
        aria-label="Copy email address"
        @click="onCopy"
      >
        <template v-if="copied">
          <BaseDrawnIcon name="smiley" class="size-6" />
          <span>Copied!</span>
        </template>
        <template v-else>
          <BaseDrawnIcon name="copy" class="size-6" />
          <span>Copy</span>
        </template>
      </button>
    </div>

    <BaseCaseStudyLink
      :to="LINKEDIN_URL"
      label="LinkedIn profile (opens in a new tab)"
      caption="LinkedIn"
      external
    />
  </div>
</template>
