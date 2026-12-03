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
    <header class="site-header shell">
      <a class="brand" href="#" aria-label="Flok home"><svg class="brand-goose" viewBox="0 0 32 32" aria-hidden="true"><path d="M18 3h8v4h3v9h-7v5h-3v3H6v-3H3v-9h4v2h7v-2h3V7h1z" fill="currentColor" /><path d="M26 9h6v5h-6z" fill="#e86c36" /><path d="M23 7h3v3h-3z" fill="#f4f3f8" /><path d="M8 25h4v2h3v2H8zm8 0h4v2h3v2h-7z" fill="#e86c36" /></svg><span>flok<span class="brand-period">.</span></span></a>
      <nav aria-label="Main navigation">
        <a href="#workflow">The workflow</a><a href="#principles">The thinking</a><a class="nav-source" href="https://github.com/flok-ai">GitHub <span aria-hidden="true">↗</span></a>
      </nav>
    </header>

    <main id="main">
      <SiteHero v-if="landing" :hero="landing.homepage.hero" />

      <section class="built-on-strip" aria-label="Built on open source technologies">
        <div class="shell built-on-inner">
          <span class="built-on-label">Built on</span><div class="technology-logos">
            <a class="technology-logo" href="https://kubernetes.io/" aria-label="Kubernetes"><img
              src="/images/logos/kubernetes.svg"
              width="34"
              height="34"
              alt=""
            ><span>Kubernetes</span></a><a class="technology-logo" href="https://argoproj.github.io/workflows/" aria-label="Argo Workflows"><img
              src="/images/logos/argo.svg"
              width="36"
              height="40"
              alt=""
            ><span>Argo Workflows</span></a><a class="technology-logo goose-technology" href="https://goose-docs.ai/" aria-label="goose"><img
              src="/images/logos/goose.png"
              width="120"
              height="34"
              alt="goose"
            ></a>
          </div>
        </div>
      </section>

      <IsolationSection />

      <ArcadeSection />

      <WorkflowSection />

      <ArchitectureSection />

      <PrinciplesSection v-if="landing" :principles="landing.principles" />

      <PlatformFeaturesSection />

      <section class="closing-section shell" aria-labelledby="closing-title">
        <div>
          <p class="eyebrow">
            STILL EXPLORING. ALWAYS BUILDING.
          </p><h2 id="closing-title">
            Come flock around.
          </h2><p>Follow the experiments, decisions, and work in progress.</p>
        </div><a class="button button-dark" href="https://github.com/flok-ai">Explore Flok on GitHub <span aria-hidden="true">↗</span></a>
      </section>
    </main>
    <footer class="site-footer shell">
      <a class="brand footer-brand" href="#">flok<span class="brand-period">.</span></a><p>A work in progress by <a href="https://julie.io">Julie Ng</a>.</p><span>HUMAN DIRECTION. ROOM TO FLY.</span>
    </footer>
  </div>
</template>
