<template>
  <SectionBase variant="main">
    <div class="flex flex-col gap-10 md:gap-12">
      <BaseSectionTitle
        title="Digital garden"
        :link="{ to: '/garden', label: 'See all', ariaLabel: 'See all garden posts' }"
      />
      <BaseGardenFlower />
    </div>
  </SectionBase>
</template>
