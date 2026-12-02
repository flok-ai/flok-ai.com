<script setup>
import IsolationSection from './features/isolation/IsolationSection.vue';
import WorkflowSection from './features/workflow/WorkflowSection.vue';
import { mountDoors } from './utils/doors.mjs';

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

let cleanup;
onMounted(() => {
  cleanup = mountDoors(document);
});
onBeforeUnmount(() => cleanup?.());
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

      <section id="doors" class="doors-section shell" aria-labelledby="doors-title">
        <div class="section-heading">
          <div>
            <p class="eyebrow">
              ANOTHER WAY TO SEE IT / EXPERIMENT 02
            </p><h2 id="doors-title">
              Same doors.<br><span>Different roles.</span>
            </h2>
          </div><p class="section-intro">
            A key opens only the doors its role allows. The planner can read code. The coder can read, push, and write pull requests. Each collects its own key, scoped to its role and repository.
          </p>
        </div>
        <div class="doors-experiment" data-doors>
          <div class="doors-map-viewport" tabindex="0" aria-label="Arcade room map. Scroll horizontally on small screens.">
            <canvas
              class="doors-canvas"
              data-doors-canvas
              role="img"
              aria-labelledby="doors-title doors-description"
            >Two geese exchange Kubernetes identities for separate keys and work across connected platform and GitHub rooms.</canvas>
          </div>
          <p id="doors-description" class="visually-hidden">
            Purple planner and teal coder geese receive Kubernetes identities from a ceiling pipe and insert them into the Credential Exchange. The role display flashes in the agent’s color, then a separate pipe drops a matching repository-scoped key. They walk through connected Flok Platform and GitHub rooms. The planner may read repo-a but is bounced from writing code. The coder may read and write code and write pull requests in repo-a; its key is rejected at repo-b. The planner returns without a key, claims “I’m a coder,” and hears “K8s says: planner.” It exits through the bottom of the connecting corridor without new credentials. This illustrates authorization, not a live GitHub connection. Use Pause or Next scene to explore still frames.
          </p>
          <div class="doors-controls">
            <p
              class="visually-hidden"
              data-door-status
              role="status"
              aria-live="polite"
            >
              01 / Collect a role-scoped token.
            </p><div>
              <button type="button" data-door-play aria-label="Pause door animation">
                Ⅱ Pause
              </button><button type="button" data-door-next>
                Next scene →
              </button><button type="button" data-door-replay>
                ↺ Replay
              </button>
            </div>
          </div>
        </div>
      </section>

      <WorkflowSection />

      <PrinciplesSection v-if="landing" :principles="landing.principles" />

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
