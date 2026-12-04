<script setup>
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
    <a class="sr-only z-10 bg-primary text-primary-foreground focus:not-sr-only focus:absolute focus:top-3 focus:left-5 focus:p-4" href="#main">Skip to content</a>
    <SiteHeader />

    <main id="main">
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
    </main>
    <SiteFooter />
  </div>
</template>
