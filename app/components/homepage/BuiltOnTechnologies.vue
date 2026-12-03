<template>
  <section class="built-on-technologies" aria-label="Built on open source technologies">
    <div class="shell built-on-inner">
      <span class="built-on-label">Built on</span>
      <div class="technology-logos">
        <NuxtLink
          class="technology-logo"
          to="https://kubernetes.io/"
          target="_blank"
          aria-label="Kubernetes"
        >
          <img
            src="/images/logos/kubernetes.svg"
            width="34"
            height="34"
            alt=""
          >
          <span>Kubernetes</span>
        </NuxtLink>
        <NuxtLink
          class="technology-logo"
          to="https://argoproj.github.io/workflows/"
          target="_blank"
          aria-label="Argo Workflows"
        >
          <img
            src="/images/logos/argo.svg"
            width="36"
            height="40"
            alt=""
          >
          <span>Argo Workflows</span>
        </NuxtLink>
        <NuxtLink
          class="technology-logo goose-technology"
          to="https://goose-docs.ai/"
          target="_blank"
          aria-label="goose"
        >
          <img
            src="/images/logos/goose.png"
            width="120"
            height="34"
            alt="goose"
          >
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
