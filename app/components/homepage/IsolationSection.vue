<script setup lang="ts">
import { mountIsolation } from '~/features/isolation/scroll-animation.mjs';

const figure = useTemplateRef<HTMLElement>('figure');
let stopAnimation: (() => void) | undefined;

onMounted(() => {
  if (figure.value) {
    stopAnimation = mountIsolation(figure.value);
  }
});

onBeforeUnmount(() => stopAnimation?.());
</script>

<template>
  <section id="isolation" class="isolation-section page-shell" aria-labelledby="isolation-title">
    <div class="section-heading isolation-heading">
      <div>
        <p class="eyebrow">
          01 / ISOLATED BY DESIGN
        </p>
        <h2 id="isolation-title">
          Room to work.<br><span>Boundaries that hold.</span>
        </h2>
      </div>
      <div class="isolation-intro">
        <p>Each goose gets its own workspace and role-scoped access. The platform sets the permissions. A more persuasive prompt doesn’t change them.</p>
        <a class="text-link" href="https://github.com/flok-ai/github-broker">Inside the GitHub broker <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
    <figure
      ref="figure"
      class="isolation-figure"
      data-isolation
      aria-labelledby="isolation-caption"
    >
      <div class="isolation-diagram">
        <div class="platform-node">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 3 4 6v6c0 5 8 9 8 9s8-4 8-9V6l-8-3Z" />
            <path d="m8 12 3 3 5-6" />
          </svg>
          <div>
            <strong>flok platform</strong><span>GitHub broker · identity → policy → token</span>
          </div>
        </div>
        <p class="issuance-label">
          ROLE-SCOPED TOKENS, ISSUED JUST IN TIME
        </p>
        <svg
          class="platform-connections"
          viewBox="0 0 900 45"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M450 0V15M150 45V15H750V45M450 15V45" />
          <polygon points="146,38 150,45 154,38" />
          <polygon points="446,38 450,45 454,38" />
          <polygon points="746,38 750,45 754,38" />
        </svg>
        <div class="agent-lanes">
          <div class="agent-lane planner-lane">
            <div class="pod-frame">
              <div class="pod-top">
                <span class="role-marker" />
                <h3>planner</h3>
                <svg
                  class="pod-lock"
                  viewBox="0 0 20 20"
                  aria-label="Separate workspace"
                  role="img"
                >
                  <rect
                    x="4"
                    y="8"
                    width="12"
                    height="9"
                    rx="2"
                  />
                  <path d="M6 8V6a4 4 0 0 1 8 0v2" />
                </svg>
              </div>
              <div class="goose-enclosure">
                <div class="goose-sprite" data-goose="0">
                  <img
                    src="/images/agents/planner-v2.png"
                    width="1254"
                    height="1254"
                    alt="Purple pixel goose, the planner"
                    loading="lazy"
                  >
                </div><span class="pod-floor" aria-hidden="true" />
              </div>
              <p class="pod-identity">
                serviceAccount: planner
              </p>
            </div>
            <div class="token-connection" aria-hidden="true">
              <span />
            </div>
            <div class="token-card">
              <p class="token-heading">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="8" cy="9" r="4" />
                  <path d="m11 12 8 8m-3-3 2-2m-5-1 2-2" />
                </svg>JIT TOKEN <span>READ</span>
              </p>
              <ul>
                <li>contents: read</li>
                <li>issues: read</li>
              </ul>
            </div>
            <div class="github-connection" aria-hidden="true" />
          </div>
          <div class="agent-lane coder-lane">
            <div class="pod-frame">
              <div class="pod-top">
                <span class="role-marker" />
                <h3>coder</h3>
                <svg
                  class="pod-lock"
                  viewBox="0 0 20 20"
                  aria-label="Separate workspace"
                  role="img"
                >
                  <rect
                    x="4"
                    y="8"
                    width="12"
                    height="9"
                    rx="2"
                  />
                  <path d="M6 8V6a4 4 0 0 1 8 0v2" />
                </svg>
              </div>
              <div class="goose-enclosure">
                <div class="goose-sprite" data-goose="1">
                  <img
                    src="/images/agents/coder.png"
                    width="1254"
                    height="1254"
                    alt="Teal pixel goose, the coder"
                    loading="lazy"
                  >
                </div><span class="pod-floor" aria-hidden="true" />
              </div>
              <p class="pod-identity">
                serviceAccount: coder
              </p>
            </div>
            <div class="token-connection" aria-hidden="true">
              <span />
            </div>
            <div class="token-card">
              <p class="token-heading">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="8" cy="9" r="4" />
                  <path d="m11 12 8 8m-3-3 2-2m-5-1 2-2" />
                </svg>JIT TOKEN <span>WRITE</span>
              </p>
              <ul>
                <li>contents: write</li>
                <li>pull_requests: write</li>
                <li>issues: read</li>
              </ul>
            </div>
            <div class="github-connection" aria-hidden="true" />
          </div>
          <div class="agent-lane reviewer-lane">
            <div class="pod-frame">
              <div class="pod-top">
                <span class="role-marker" />
                <h3>reviewer</h3><span class="proposed-role">PROPOSED</span>
              </div>
              <div class="goose-enclosure">
                <div class="goose-sprite" data-goose="2">
                  <img
                    src="/images/agents/reviewer-pink-v2.png"
                    width="1254"
                    height="1254"
                    alt="Pink pixel goose, the proposed reviewer"
                    loading="lazy"
                  >
                </div><span class="pod-floor" aria-hidden="true" />
              </div>
              <p class="pod-identity">
                serviceAccount: reviewer*
              </p>
            </div>
            <div class="token-connection" aria-hidden="true">
              <span />
            </div>
            <div class="token-card proposed-token">
              <p class="token-heading">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="8" cy="9" r="4" />
                  <path d="m11 12 8 8m-3-3 2-2m-5-1 2-2" />
                </svg>PROPOSED TOKEN
              </p>
              <ul>
                <li>contents: read</li>
                <li>pull_requests: write</li>
              </ul>
              <p class="proposed-policy">
                Illustrative policy
              </p>
            </div>
            <div class="github-connection" aria-hidden="true" />
          </div>
        </div>
        <div class="github-rail" aria-hidden="true" />
        <div class="github-node">
          <strong>GitHub</strong><span>Assigned repository only</span>
        </div>
        <div class="isolation-legend">
          <span>
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <rect
                x="4"
                y="8"
                width="12"
                height="9"
                rx="2"
              />
              <path d="M6 8V6a4 4 0 0 1 8 0v2" />
            </svg>Separate workspaces</span><span>Role-scoped access</span><span>Expiring tokens</span>
        </div>
      </div>
      <figcaption id="isolation-caption">
        <span>THE GEESE CAN HOP. THEIR PERMISSIONS STAY PUT.</span>
        <p>Planner and coder scopes reflect the current broker policy. <strong>*Reviewer is a proposed role</strong>; its permissions here are illustrative. Workspace isolation and token authorization are separate controls.</p>
      </figcaption>
    </figure>
  </section>
</template>
