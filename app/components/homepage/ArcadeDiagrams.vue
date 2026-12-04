<script setup lang="ts">
import permissionsDiagram from '~/features/arcade/broker-permissions.txt?raw';
</script>

<template>
  <div class="mt-4 grid justify-items-center gap-3">
    <p class="m-0 text-sm text-muted-foreground">
      See diagrams
    </p>
    <div class="flex flex-wrap justify-center gap-3">
      <UiDiagramDialog
        label="Role permissions"
        title="Role permissions"
        description="Kubernetes identifies the pod’s ServiceAccount. The broker grants the planner read access to code and issues. The coder can write code and pull requests and read issues. Both tokens apply to one repository."
      >
        <pre class="m-0 w-max font-mono text-xs leading-normal" aria-hidden="true">{{ permissionsDiagram }}</pre>
      </UiDiagramDialog>

      <UiDiagramDialog
        label="Token request sequence"
        title="Token request sequence"
        fit-on-desktop
        description="Follow a planner pod’s request as the broker verifies its identity with Kubernetes and exchanges it for a repository-scoped GitHub token."
      >
        <img
          class="block h-auto w-full min-w-[700px] sm:h-full sm:min-w-0 sm:object-contain"
          src="/images/diagrams/broker-token-sequence.svg"
          alt="The pod sends its ServiceAccount token. The broker verifies it and reads the pod’s repository assignment, then asks GitHub for a token scoped to that repository and the planner’s permissions. GitHub returns the token and its expiry, which the broker passes to the pod."
        >
      </UiDiagramDialog>
    </div>
  </div>
</template>
