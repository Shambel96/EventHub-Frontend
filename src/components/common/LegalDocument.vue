<template>
  <div class="bg-slate-50">
    <header class="bg-brand-blue text-white">
      <div class="mx-auto max-w-6xl px-6 py-14 sm:px-8 sm:py-20">
        <div aria-hidden="true" class="mb-5 h-1 w-12 rounded-full bg-brand-yellow"></div>
        <h1 class="text-4xl font-black tracking-tight sm:text-5xl">{{ title }}</h1>
        <p class="mt-4 max-w-2xl text-base leading-7 text-blue-100 sm:text-lg">{{ summary }}</p>
      </div>
    </header>

    <div class="mx-auto grid max-w-6xl gap-6 px-6 py-8 sm:px-8 sm:py-12 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-8">
      <nav aria-label="On this page" class="self-start rounded-2xl border border-slate-200 bg-white p-5">
        <h2 class="mb-3 text-sm font-bold text-brand-blue">On this page</h2>
        <ul class="space-y-1">
          <li v-for="section in sections" :key="section.id">
            <a :href="'#' + section.id" class="block rounded-md px-2 py-1.5 text-sm text-slate-700 hover:bg-slate-100 hover:text-brand-blue focus-visible:outline-2 focus-visible:outline-brand-blue">
              {{ section.title }}
            </a>
          </li>
        </ul>
      </nav>

      <article class="min-w-0 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white px-6 sm:px-9">
        <section v-for="section in sections" :id="section.id" :key="section.id" :aria-labelledby="section.id + '-title'" class="scroll-mt-24 space-y-3 py-6 sm:py-8">
          <h2 :id="section.id + '-title'" class="text-xl font-bold text-brand-blue sm:text-2xl">{{ section.title }}</h2>
          <p v-for="paragraph in section.paragraphs" :key="paragraph" class="leading-7 text-slate-700">{{ paragraph }}</p>
          <ul v-if="section.items?.length" class="list-disc space-y-2 pl-5 leading-7 text-slate-700 marker:text-brand-blue">
            <li v-for="item in section.items" :key="item">{{ item }}</li>
          </ul>
          <a v-if="section.id === 'contact' && supportEmail" :href="'mailto:' + supportEmail" class="inline-block break-all font-semibold text-brand-blue underline underline-offset-4">
            {{ supportEmail }}
          </a>
        </section>

        <div class="py-6">
          <NuxtLink :to="relatedTo" class="inline-flex min-h-10 items-center rounded-lg bg-brand-yellow px-4 text-sm font-bold text-brand-blue hover:bg-yellow-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue">
            {{ relatedLabel }}
          </NuxtLink>
        </div>
      </article>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  title: string
  summary: string
  sections: { id: string; title: string; paragraphs?: string[]; items?: string[] }[]
  relatedTo: string
  relatedLabel: string
}>()

const supportEmail = useRuntimeConfig().public.supportEmail.trim()
</script>
