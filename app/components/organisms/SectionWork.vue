<script setup lang="ts">
import { WORK_CARDS } from '~/constants/work-data'
</script>

<template>
  <SectionBase variant="main">
    <div class="flex flex-col gap-10 md:gap-12">
      <BaseSectionTitle
        title="Selected work"
        :link="{ to: '/work', label: 'See all', ariaLabel: 'See all projects' }"
      />
      <div class="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 md:gap-y-20">
        <BaseProjectFeature
          v-for="card in WORK_CARDS"
          :key="card.to"
          :card="card"
        />
      </div>
    </div>
  </SectionBase>
</template>
