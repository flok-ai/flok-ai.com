<script setup>
import { mountWorkflow } from './utils/workflow.mjs';
import IsolationSection from './features/isolation/IsolationSection.vue';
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
  const stopWorkflow = mountWorkflow(document);
  const stopDoors = mountDoors(document);
  cleanup = () => {
    stopWorkflow();
    stopDoors();
  };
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

      <section id="workflow" class="workflow-section shell" aria-labelledby="workflow-title">
        <div class="section-heading">
          <div>
            <p class="eyebrow">
              02 / THE WORKFLOW
            </p><h2 id="workflow-title">
              A little autonomy.<br>A lot of intention.
            </h2>
          </div><p class="section-intro">
            Follow one task from an idea to a reviewed change. Agents do the legwork. You decide what lands.
          </p>
        </div>
        <div
          class="workflow-board"
          data-workflow
          data-stage="0"
          data-paused="false"
        >
          <div class="board-header">
            <div><span class="board-dot" /><span>FROM INTENT TO CHANGE</span><span class="board-version">/ 001</span></div><span class="demo-label">ILLUSTRATIVE WORKFLOW</span>
          </div>
          <div class="pipeline" role="group" aria-label="Explore workflow stages">
            <svg
              class="pipeline-line"
              viewBox="0 0 1000 80"
              preserveAspectRatio="none"
              aria-hidden="true"
            ><path class="track" d="M90 40H910" /><path class="track-active" d="M90 40H910" /><path class="moving-packet" d="M90 40H910" /></svg>
            <button
              type="button"
              class="stage is-current"
              data-stage-button="0"
              aria-pressed="true"
            >
              <span class="stage-number">01 / HUMAN</span><span class="stage-icon icon-intent" aria-hidden="true">◎</span><span class="stage-name">Define</span><span class="stage-caption">Intent + acceptance</span><span class="stage-state">IN PROGRESS</span>
            </button>
            <button
              type="button"
              class="stage"
              data-stage-button="1"
              aria-pressed="false"
            >
              <span class="stage-number">02 / AGENT</span><span class="stage-icon icon-build" aria-hidden="true">&lt;/&gt;</span><span class="stage-name">Build</span><span class="stage-caption">An isolated workspace</span><span class="stage-state">QUEUED</span>
            </button>
            <button
              type="button"
              class="stage"
              data-stage-button="2"
              aria-pressed="false"
            >
              <span class="stage-number">03 / AUTOMATION</span><span class="stage-icon icon-check" aria-hidden="true">✓</span><span class="stage-name">Verify</span><span class="stage-caption">Checks + evidence</span><span class="stage-state">QUEUED</span>
            </button>
            <button
              type="button"
              class="stage"
              data-stage-button="3"
              aria-pressed="false"
            >
              <span class="stage-number">04 / HUMAN</span><span class="stage-icon icon-review" aria-hidden="true">⊞</span><span class="stage-name">Review</span><span class="stage-caption">A deliberate checkpoint</span><span class="stage-state">QUEUED</span>
            </button>
            <button
              type="button"
              class="stage"
              data-stage-button="4"
              aria-pressed="false"
            >
              <span class="stage-number">05 / HUMAN</span><span class="stage-icon icon-merge" aria-hidden="true">↗</span><span class="stage-name">Merge</span><span class="stage-caption">An approved change</span><span class="stage-state">QUEUED</span>
            </button>
          </div>
          <div class="board-detail">
            <div class="detail-copy">
              <p class="detail-kicker" data-detail-kicker>
                YOU SET THE DIRECTION
              </p><h3 data-detail-title>
                Start with a well-shaped task.
              </h3><p data-detail-body>
                Define the desired change, its scope, and what success looks like before an agent starts work.
              </p>
            </div><div class="artifact">
              <div class="artifact-top">
                <span class="artifact-type" data-artifact-type>ISSUE</span><span data-artifact-id>task-001.md</span><span aria-hidden="true">↗</span>
              </div><p class="artifact-content" data-artifact-content>
                Clear intent.<br>Explicit boundaries.<br>Acceptance criteria.
              </p><div class="artifact-footer">
                <span class="square-dot" /><span data-artifact-footer>Ready for an agent</span>
              </div>
            </div>
          </div>
          <div class="board-controls">
            <p
              class="workflow-status"
              data-status
              role="status"
              aria-live="polite"
            >
              01 / Define · You set the direction
            </p><div class="control-buttons">
              <button
                type="button"
                class="play-control"
                data-play
                aria-label="Pause animation"
              >
                Ⅱ <span>Pause</span>
              </button><button type="button" class="replay-control" data-replay>
                <span aria-hidden="true">↺</span> Replay
              </button><button
                type="button"
                class="approve-control"
                data-approve
                hidden
              >
                Approve demo change <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </div>
        <p class="diagram-caption">
          <span>FIG. 01 — AUTONOMY WITH CHECKPOINTS</span><span>Click any stage to explore. The demo pauses for human review.</span>
        </p>
      </section>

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
