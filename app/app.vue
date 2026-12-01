<script setup>
import { mountWorkflow } from './utils/workflow.mjs'
import { mountIsolation } from './utils/isolation.mjs'
import { mountDoors } from './utils/doors.mjs'
let cleanup
onMounted(() => {
  const stopWorkflow = mountWorkflow(document)
  const stopIsolation = mountIsolation(document)
  const stopDoors = mountDoors(document)
  cleanup = () => { stopWorkflow(); stopIsolation(); stopDoors() }
})
onBeforeUnmount(() => cleanup?.())
</script>

<template>
  <div class="site-wrap">
    <a class="skip-link" href="#main">Skip to content</a>
    <header class="site-header shell">
      <a class="brand" href="#" aria-label="Flok home"><svg class="brand-goose" viewBox="0 0 32 32" aria-hidden="true"><path d="M18 3h8v4h3v9h-7v5h-3v3H6v-3H3v-9h4v2h7v-2h3V7h1z" fill="currentColor"/><path d="M26 9h6v5h-6z" fill="#e86c36"/><path d="M23 7h3v3h-3z" fill="#f4f3f8"/><path d="M8 25h4v2h3v2H8zm8 0h4v2h3v2h-7z" fill="#e86c36"/></svg><span>flok<span class="brand-period">.</span></span></a>
      <nav aria-label="Main navigation"><a href="#workflow">The workflow</a><a href="#principles">The thinking</a><a class="nav-source" href="https://github.com/flok-ai">GitHub <span aria-hidden="true">↗</span></a></nav>
    </header>

    <main id="main">
      <section class="hero shell" aria-labelledby="hero-title">
        <div class="hero-copy">
          <p class="eyebrow"><span class="square-dot"></span> OPEN SOURCE SOFTWARE FACTORY</p>
          <h1 id="hero-title">Agents move.<br /><span>You steer.</span></h1>
          <p class="hero-description">Give your coding agents room to work.<br class="desktop-break" /> Give every task a clear direction, a boundary,<br class="desktop-break" /> and a human who owns the outcome.</p>
          <div class="hero-actions"><a class="button button-dark" href="#workflow">Follow the workflow <span aria-hidden="true">↓</span></a><a class="text-link" href="https://github.com/flok-ai">Explore on GitHub <span aria-hidden="true">↗</span></a></div>
        </div>
        <div class="hero-art" aria-label="Three pixel art geese represent a flock of independent coding agents" role="img">
          <img class="flock-image" src="/images/flock.png" alt="" width="1280" height="1280" fetchpriority="high" />
          <div class="art-label art-label-top" aria-hidden="true"><span class="square-dot"></span> INDEPENDENT BY DESIGN</div>
          <div class="art-label art-label-bottom" aria-hidden="true">ONE TASK. ONE GOOSE. ONE POD.<span class="label-arrow">↗</span></div>
        </div>
      </section>

      <section class="built-on-strip" aria-label="Built on open source technologies"><div class="shell built-on-inner"><span class="built-on-label">Built on</span><div class="technology-logos"><a class="technology-logo" href="https://kubernetes.io/" aria-label="Kubernetes"><img src="/images/logos/kubernetes.svg" width="34" height="34" alt="" /><span>Kubernetes</span></a><a class="technology-logo" href="https://argoproj.github.io/workflows/" aria-label="Argo Workflows"><img src="/images/logos/argo.svg" width="36" height="40" alt="" /><span>Argo Workflows</span></a><a class="technology-logo goose-technology" href="https://goose-docs.ai/" aria-label="goose"><img src="/images/logos/goose.png" width="120" height="34" alt="goose" /></a></div></div></section>

      <section id="isolation" class="isolation-section shell" aria-labelledby="isolation-title">
        <div class="section-heading isolation-heading"><div><p class="eyebrow">01 / ISOLATED BY DESIGN</p><h2 id="isolation-title">Room to work.<br /><span>Boundaries that hold.</span></h2></div><div class="isolation-intro"><p>Each goose gets its own workspace and role-scoped access. The platform sets the permissions. A more persuasive prompt doesn’t change them.</p><a class="text-link" href="https://github.com/flok-ai/github-broker">Inside the GitHub broker <span aria-hidden="true">↗</span></a></div></div>
        <figure class="isolation-figure" data-isolation aria-labelledby="isolation-caption">
          <div class="isolation-diagram">
            <div class="platform-node"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 4 6v6c0 5 8 9 8 9s8-4 8-9V6l-8-3Z"/><path d="m8 12 3 3 5-6"/></svg><div><strong>flok platform</strong><span>GitHub broker · identity → policy → token</span></div></div>
            <p class="issuance-label">ROLE-SCOPED TOKENS, ISSUED JUST IN TIME</p>
            <svg class="platform-connections" viewBox="0 0 900 45" preserveAspectRatio="none" aria-hidden="true"><path d="M450 0V15M150 45V15H750V45M450 15V45"/><polygon points="146,38 150,45 154,38"/><polygon points="446,38 450,45 454,38"/><polygon points="746,38 750,45 754,38"/></svg>
            <div class="agent-lanes">
              <div class="agent-lane planner-lane"><div class="pod-frame"><div class="pod-top"><span class="role-marker"></span><h3>planner</h3><svg class="pod-lock" viewBox="0 0 20 20" aria-label="Separate workspace" role="img"><rect x="4" y="8" width="12" height="9" rx="2"/><path d="M6 8V6a4 4 0 0 1 8 0v2"/></svg></div><div class="goose-enclosure"><div class="goose-sprite" data-goose="0"><img src="/images/agents/planner-v2.png" width="1254" height="1254" alt="Purple pixel goose, the planner" loading="lazy" /></div><span class="pod-floor" aria-hidden="true"></span></div><p class="pod-identity">serviceAccount: planner</p></div><div class="token-connection" aria-hidden="true"><span></span></div><div class="token-card"><p class="token-heading"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="8" cy="9" r="4"/><path d="m11 12 8 8m-3-3 2-2m-5-1 2-2"/></svg>JIT TOKEN <span>READ</span></p><ul><li>contents: read</li><li>issues: read</li></ul></div><div class="github-connection" aria-hidden="true"></div></div>
              <div class="agent-lane coder-lane"><div class="pod-frame"><div class="pod-top"><span class="role-marker"></span><h3>coder</h3><svg class="pod-lock" viewBox="0 0 20 20" aria-label="Separate workspace" role="img"><rect x="4" y="8" width="12" height="9" rx="2"/><path d="M6 8V6a4 4 0 0 1 8 0v2"/></svg></div><div class="goose-enclosure"><div class="goose-sprite" data-goose="1"><img src="/images/agents/coder.png" width="1254" height="1254" alt="Teal pixel goose, the coder" loading="lazy" /></div><span class="pod-floor" aria-hidden="true"></span></div><p class="pod-identity">serviceAccount: coder</p></div><div class="token-connection" aria-hidden="true"><span></span></div><div class="token-card"><p class="token-heading"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="8" cy="9" r="4"/><path d="m11 12 8 8m-3-3 2-2m-5-1 2-2"/></svg>JIT TOKEN <span>WRITE</span></p><ul><li>contents: write</li><li>pull_requests: write</li><li>issues: read</li></ul></div><div class="github-connection" aria-hidden="true"></div></div>
              <div class="agent-lane reviewer-lane"><div class="pod-frame"><div class="pod-top"><span class="role-marker"></span><h3>reviewer</h3><span class="proposed-role">PROPOSED</span></div><div class="goose-enclosure"><div class="goose-sprite" data-goose="2"><img src="/images/agents/reviewer-pink-v2.png" width="1254" height="1254" alt="Pink pixel goose, the proposed reviewer" loading="lazy" /></div><span class="pod-floor" aria-hidden="true"></span></div><p class="pod-identity">serviceAccount: reviewer*</p></div><div class="token-connection" aria-hidden="true"><span></span></div><div class="token-card proposed-token"><p class="token-heading"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="8" cy="9" r="4"/><path d="m11 12 8 8m-3-3 2-2m-5-1 2-2"/></svg>PROPOSED TOKEN</p><ul><li>contents: read</li><li>pull_requests: write</li></ul><p class="proposed-policy">Illustrative policy</p></div><div class="github-connection" aria-hidden="true"></div></div>
            </div>
            <div class="github-rail" aria-hidden="true"></div>
            <div class="github-node"><strong>GitHub</strong><span>Assigned repository only</span></div>
            <div class="isolation-legend"><span><svg viewBox="0 0 20 20" aria-hidden="true"><rect x="4" y="8" width="12" height="9" rx="2"/><path d="M6 8V6a4 4 0 0 1 8 0v2"/></svg>Separate workspaces</span><span>Role-scoped access</span><span>Expiring tokens</span></div>
          </div>
          <figcaption id="isolation-caption"><span>THE GEESE CAN HOP. THEIR PERMISSIONS STAY PUT.</span><p>Planner and coder scopes reflect the current broker policy. <strong>*Reviewer is a proposed role</strong>; its permissions here are illustrative. Workspace isolation and token authorization are separate controls.</p></figcaption>
        </figure>
      </section>

      <section id="doors" class="doors-section shell" aria-labelledby="doors-title">
        <div class="section-heading"><div><p class="eyebrow">ANOTHER WAY TO SEE IT / EXPERIMENT 02</p><h2 id="doors-title">Same doors.<br /><span>Different roles.</span></h2></div><p class="section-intro">A key opens only the doors its role allows. The planner can read code. The coder can read, push, and write pull requests. Each collects its own key, scoped to its role and repository.</p></div>
        <div class="doors-experiment" data-doors>
          <div class="doors-map-viewport" tabindex="0" aria-label="Arcade room map. Scroll horizontally on small screens."><canvas class="doors-canvas" data-doors-canvas role="img" aria-labelledby="doors-title doors-description">Two geese exchange Kubernetes identities for separate keys and work across connected platform and GitHub rooms.</canvas></div>
          <p id="doors-description" class="visually-hidden">Purple planner and teal coder geese receive Kubernetes identities from a ceiling pipe and insert them into the Credential Exchange. The role display flashes in the agent’s color, then a separate pipe drops a matching repository-scoped key. They walk through connected Flok Platform and GitHub rooms. The planner may read repo-a but is bounced from writing code. The coder may read and write code and write pull requests in repo-a; its key is rejected at repo-b. The planner returns without a key, claims “I’m a coder,” and hears “K8s says: planner.” It exits through the bottom of the connecting corridor without new credentials. This illustrates authorization, not a live GitHub connection. Use Pause or Next scene to explore still frames.</p>
          <div class="doors-controls"><p class="visually-hidden" data-door-status role="status" aria-live="polite">01 / Collect a role-scoped token.</p><div><button type="button" data-door-play aria-label="Pause door animation">Ⅱ Pause</button><button type="button" data-door-next>Next scene →</button><button type="button" data-door-replay>↺ Replay</button></div></div>
        </div>
      </section>

      <section id="workflow" class="workflow-section shell" aria-labelledby="workflow-title">
        <div class="section-heading"><div><p class="eyebrow">02 / THE WORKFLOW</p><h2 id="workflow-title">A little autonomy.<br />A lot of intention.</h2></div><p class="section-intro">Follow one task from an idea to a reviewed change. Agents do the legwork. You decide what lands.</p></div>
        <div class="workflow-board" data-workflow data-stage="0" data-paused="false">
          <div class="board-header"><div><span class="board-dot"></span><span>FROM INTENT TO CHANGE</span><span class="board-version">/ 001</span></div><span class="demo-label">ILLUSTRATIVE WORKFLOW</span></div>
          <div class="pipeline" role="group" aria-label="Explore workflow stages">
            <svg class="pipeline-line" viewBox="0 0 1000 80" preserveAspectRatio="none" aria-hidden="true"><path class="track" d="M90 40H910"/><path class="track-active" d="M90 40H910"/><path class="moving-packet" d="M90 40H910"/></svg>
            <button type="button" class="stage is-current" data-stage-button="0" aria-pressed="true"><span class="stage-number">01 / HUMAN</span><span class="stage-icon icon-intent" aria-hidden="true">◎</span><span class="stage-name">Define</span><span class="stage-caption">Intent + acceptance</span><span class="stage-state">IN PROGRESS</span></button>
            <button type="button" class="stage" data-stage-button="1" aria-pressed="false"><span class="stage-number">02 / AGENT</span><span class="stage-icon icon-build" aria-hidden="true">&lt;/&gt;</span><span class="stage-name">Build</span><span class="stage-caption">An isolated workspace</span><span class="stage-state">QUEUED</span></button>
            <button type="button" class="stage" data-stage-button="2" aria-pressed="false"><span class="stage-number">03 / AUTOMATION</span><span class="stage-icon icon-check" aria-hidden="true">✓</span><span class="stage-name">Verify</span><span class="stage-caption">Checks + evidence</span><span class="stage-state">QUEUED</span></button>
            <button type="button" class="stage" data-stage-button="3" aria-pressed="false"><span class="stage-number">04 / HUMAN</span><span class="stage-icon icon-review" aria-hidden="true">⊞</span><span class="stage-name">Review</span><span class="stage-caption">A deliberate checkpoint</span><span class="stage-state">QUEUED</span></button>
            <button type="button" class="stage" data-stage-button="4" aria-pressed="false"><span class="stage-number">05 / HUMAN</span><span class="stage-icon icon-merge" aria-hidden="true">↗</span><span class="stage-name">Merge</span><span class="stage-caption">An approved change</span><span class="stage-state">QUEUED</span></button>
          </div>
          <div class="board-detail"><div class="detail-copy"><p class="detail-kicker" data-detail-kicker>YOU SET THE DIRECTION</p><h3 data-detail-title>Start with a well-shaped task.</h3><p data-detail-body>Define the desired change, its scope, and what success looks like before an agent starts work.</p></div><div class="artifact"><div class="artifact-top"><span class="artifact-type" data-artifact-type>ISSUE</span><span data-artifact-id>task-001.md</span><span aria-hidden="true">↗</span></div><p class="artifact-content" data-artifact-content>Clear intent.<br />Explicit boundaries.<br />Acceptance criteria.</p><div class="artifact-footer"><span class="square-dot"></span><span data-artifact-footer>Ready for an agent</span></div></div></div>
          <div class="board-controls"><p class="workflow-status" data-status role="status" aria-live="polite">01 / Define · You set the direction</p><div class="control-buttons"><button type="button" class="play-control" data-play aria-label="Pause animation">Ⅱ <span>Pause</span></button><button type="button" class="replay-control" data-replay><span aria-hidden="true">↺</span> Replay</button><button type="button" class="approve-control" data-approve hidden>Approve demo change <span aria-hidden="true">→</span></button></div></div>
        </div>
        <p class="diagram-caption"><span>FIG. 01 — AUTONOMY WITH CHECKPOINTS</span><span>Click any stage to explore. The demo pauses for human review.</span></p>
      </section>

      <section id="principles" class="principles-section shell" aria-labelledby="principles-title"><div class="principles-heading"><p class="eyebrow">03 / THE THINKING</p><h2 id="principles-title">A flock needs<br />a flight plan.</h2><p>AI native development starts with the system around the agent.</p><a class="text-link" href="https://julie.io/blog/architecting-and-herding-coding-agents">Read the thinking <span aria-hidden="true">↗</span></a></div><div class="principles-list"><article><span class="principle-index">01</span><div><h3>Direction before delegation.</h3><p>Make the goal and acceptance criteria explicit. Small, well-defined tasks give an agent a useful place to start.</p></div><span class="principle-glyph" aria-hidden="true">↗</span></article><article><span class="principle-index">02</span><div><h3>Every agent, its own space.</h3><p>Separate identities and isolated workspaces make the boundaries part of the system.</p></div><span class="principle-glyph" aria-hidden="true">⊞</span></article><article><span class="principle-index">03</span><div><h3>Evidence before confidence.</h3><p>Bring back a change that can be inspected, tested, and reviewed. Keep a human accountable for the outcome.</p></div><span class="principle-glyph" aria-hidden="true">✓</span></article></div></section>

      <section class="closing-section shell" aria-labelledby="closing-title"><div><p class="eyebrow">STILL EXPLORING. ALWAYS BUILDING.</p><h2 id="closing-title">Come flock around.</h2><p>Follow the experiments, decisions, and work in progress.</p></div><a class="button button-dark" href="https://github.com/flok-ai">Explore Flok on GitHub <span aria-hidden="true">↗</span></a></section>
    </main>
    <footer class="site-footer shell"><a class="brand footer-brand" href="#">flok<span class="brand-period">.</span></a><p>A work in progress by <a href="https://julie.io">Julie Ng</a>.</p><span>HUMAN DIRECTION. ROOM TO FLY.</span></footer>
  </div>
</template>
