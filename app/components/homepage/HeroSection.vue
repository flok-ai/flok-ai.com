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
    <img
      class="block h-auto w-full max-w-[600px] justify-self-center"
      src="/images/diagrams/two-modes.svg"
      alt="Two modes of working with AI. An interactive laptop session writes scoped issues to GitHub. Headless agents pull those issues from GitHub and open pull requests."
      width="600"
      height="304"
      fetchpriority="high"
    >
  </section>
</template>
