<script setup lang="ts">
useHead({
  title: 'Get in touch with Bruna Fusiger',
  titleTemplate: '%s',
  meta: [
    {
      name: 'description',
      content: 'UX/UI Designer based in Zurich, Switzerland. Open to opportunities. Permit B, authorized to work.',
    },
  ],
})

definePageMeta({
  hideFooter: true,
})
</script>

<template>
  <main class="section-outer section-space min-h-[50vh]">
    <section class="relative isolate min-h-[calc(100vh-var(--site-header-h,5.5rem))]">
      <div class="section-grid relative z-10">
        <div class="col-main flex w-full min-w-0 flex-col gap-10 md:gap-16">
          <BaseSectionTitle title="Let's talk." size="large">
            <template #description>Whether it's a job opportunity, a project, or just a good conversation about design and code. I'm here.</template>
          </BaseSectionTitle>

          <div class="flex flex-wrap gap-x-8 gap-y-3">
            <BasePillTag plain>
              <template #icon>
                <BaseDrawnIcon name="location" class="size-6 text-brand" />
              </template>
              Based in Zurich, Switzerland
            </BasePillTag>
            <BasePillTag plain>
              <template #icon>
                <BaseDrawnIcon name="person" class="size-6 text-brand" />
              </template>
              Permit B · Authorized to work
            </BasePillTag>
            <BasePillTag plain>
              <template #icon>
                <BaseDrawnIcon name="briefcase" class="size-6 text-brand" />
              </template>
              Available for work
            </BasePillTag>
          </div>

          <BaseRulesRulerFrame>
            <BaseContactOutreach />
          </BaseRulesRulerFrame>
        </div>
      </div>
    </section>
  </main>
</template>
