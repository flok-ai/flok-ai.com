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
  <div class="site-wrap">
    <a class="skip-link" href="#main">Skip to content</a>
    <SiteHeader />

    <main id="main">
      <HomepageHeroSection v-if="landing" :hero="landing.homepage.hero" />

      <HomepageBuiltOnTechnologies />

      <HomepageIsolationSection />

      <HomepageArcadeSection />

      <HomepageWorkflowSection />

      <HomepageArchitectureSection />

      <HomepagePrinciplesSection v-if="landing" :principles="landing.principles" />

      <HomepagePlatformFeaturesSection />

      <HomepageProjectInvitation />
    </main>
    <SiteFooter />
  </div>
</template>
