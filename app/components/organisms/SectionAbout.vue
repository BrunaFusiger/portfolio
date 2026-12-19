<script setup lang="ts">
import { TRAJECTORY_STOPS } from '~/constants/trajectory-stops'
</script>

<template>
  <SectionBase variant="main">
    <div class="flex flex-col gap-10 md:gap-12">
      <BaseSectionTitle title="Behind the pixels..." />
      <BaseTrajectoryGlobe :stops="TRAJECTORY_STOPS" />
    </div>
  </SectionBase>
</template>
