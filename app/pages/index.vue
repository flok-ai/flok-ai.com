<script setup lang="ts">
defineOptions({ name: 'HomePage' });

const { data: landing, error } = await useAsyncData('landing-content', async () => {
  const [homepage, principles] = await Promise.all([queryCollection('homepage').path('/').first(), queryCollection('principles').first()]);

  if (!homepage || !principles) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Flok landing content is missing',
    });
  }

  return {
    homepage,
    principles,
  };
});

if (error.value) {
  throw error.value;
}

useSeoMeta({
  title: () => landing.value?.homepage.title,
  description: () => landing.value?.homepage.description,
});
</script>

<template>
  <div>
    <HomepageHeroSection v-if="landing" :hero="landing.homepage.hero" />

    <HomepageFactoryFieldSection v-if="landing" :copy="landing.homepage.factoryField" />
    <HomepageBuiltOnTechnologies />

    <div class="grid grid-cols-1 gap-14 pt-14 md:gap-20 md:pt-20">
      <!-- <HomepagePrinciplesSection v-if="landing" :principles="landing.principles" /> -->
      <HomepageArchitectureSection />
      <HomepageJustInTimeAccessSection />
      <HomepagePlatformFeaturesSection />
      <HomepageProjectInvitation />
    </div>
  </div>
</template>
