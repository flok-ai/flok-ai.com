<script setup>
import ArcadeSection from './features/arcade/ArcadeSection.vue';
import IsolationSection from './features/isolation/IsolationSection.vue';
import WorkflowSection from './features/workflow/WorkflowSection.vue';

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
      <SiteHero v-if="landing" :hero="landing.homepage.hero" />

      <BuiltOnTechnologies />

      <IsolationSection />

      <ArcadeSection />

      <WorkflowSection />

      <ArchitectureSection />

      <PrinciplesSection v-if="landing" :principles="landing.principles" />

      <PlatformFeaturesSection />

      <ProjectInvitation />
    </main>
    <SiteFooter />
  </div>
</template>
