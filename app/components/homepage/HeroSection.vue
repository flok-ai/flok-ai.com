<script setup lang="ts">
import type { Collections } from '@nuxt/content';

defineProps<{ hero: Collections['homepage']['hero'] }>();
</script>

<template>
  <section
    class="page-shell grid grid-cols-[1.15fr_1fr] items-center gap-[30px] pt-[70px] pb-[78px]
    min-[1500px]:py-[90px]
    max-[1101px]:gap-[35px]
    max-[761px]:grid-cols-1 max-[761px]:gap-10 max-[761px]:py-[45px]"
    aria-labelledby="hero-title"
  >
    <div>
      <p class="eyebrow">
        <span class="square-dot" /> {{ hero.eyebrow }}
      </p>
      <h1
        id="hero-title"
        class="m-0 mb-[30px] text-[clamp(66px,6.5vw,92px)] leading-[1.01] font-semibold tracking-[-5.5px]
        max-[1101px]:text-[72px] max-[1101px]:tracking-[-4px]
        max-[761px]:text-[clamp(57px,10vw,75px)] max-[761px]:tracking-[-3.5px]"
      >
        {{ hero.heading[0] }}<br><span class="text-accent">{{ hero.heading[1] }}</span>
      </h1>
      <p class="m-0 mb-[30px] text-[18px] leading-[1.7] text-[#5d5b66] max-[1101px]:text-[16px] max-[761px]:max-w-[430px] max-[761px]:text-[17px]">
        {{ hero.description[0] }}<br class="max-[1101px]:hidden"> {{ hero.description[1] }}<br class="max-[1101px]:hidden"> {{ hero.description[2] }}
      </p>
      <div
        class="flex flex-wrap items-center gap-[25px]
        max-[1101px]:flex-col max-[1101px]:items-start max-[1101px]:gap-[18px]
        max-[761px]:flex-row max-[761px]:items-center max-[761px]:gap-5
        max-[371px]:flex-col max-[371px]:items-start"
      >
        <UiButton as-child size="hero">
          <a :href="hero.workflowLink.href">
            {{ hero.workflowLink.label }} <span class="inline-flex size-5 shrink-0 items-center justify-center text-lg leading-none font-normal" aria-hidden="true">↓</span>
          </a>
        </UiButton>
        <UiButton
          as-child
          variant="outline"
          size="hero"
        >
          <NuxtLink :to="hero.githubLink.href" target="_blank">
            {{ hero.githubLink.label }} <span class="inline-flex size-5 shrink-0 items-center justify-center text-lg leading-none font-normal" aria-hidden="true">↗</span>
          </NuxtLink>
        </UiButton>
      </div>
    </div>
    <div
      class="hero-art relative isolate h-[475px] border border-solid border-border
      min-[1500px]:h-[500px]
      max-[1101px]:h-[440px]
      max-[761px]:h-[370px] max-[761px]:w-full max-[761px]:max-w-[470px] max-[761px]:justify-self-center
      max-[371px]:h-[310px]"
      :aria-label="hero.artwork.description"
      role="img"
    >
      <img
        class="absolute top-[2%] left-[4%] z-[2] size-[93%] object-contain drop-shadow-[7px_10px_0_#006d6210] max-[761px]:left-[8%] max-[761px]:h-[95%] max-[761px]:w-[85%]"
        src="/images/flock.png"
        alt=""
        width="1280"
        height="1280"
        fetchpriority="high"
      >
      <div class="art-label top-[82px] -right-3 rotate-3 bg-background max-[761px]:top-[65px] max-[761px]:-right-[5px]" aria-hidden="true">
        <span class="square-dot" /> {{ hero.artwork.topLabel }}
      </div>
      <div class="art-label bottom-[63px] -left-4 -rotate-3 bg-accent-soft max-[761px]:bottom-[50px] max-[761px]:-left-1.5" aria-hidden="true">
        {{ hero.artwork.bottomLabel }}<span class="text-[19px]">↗</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
@reference "../../assets/tailwind.css";

.hero-art {
  background-image: radial-gradient(#b8b3c8 0.8px, transparent 0.8px);
  background-size: 20px 20px;
}

.hero-art::before,
.hero-art::after {
  content: '+';
  position: absolute;
  z-index: 1;
  color: var(--color-accent);
  background: var(--color-background);
  font: 16px/1 var(--font-mono);
}

.hero-art::before {
  top: -9px;
  left: -6px;
}

.hero-art::after {
  right: -6px;
  bottom: -9px;
}

.art-label {
  @apply absolute z-[4] flex items-center gap-2.5 border border-solid border-foreground px-[13px] py-[11px] font-mono text-[9px] tracking-[0.5px] shadow-[4px_4px_0_#20272212] max-[371px]:text-[7px];
}
</style>
