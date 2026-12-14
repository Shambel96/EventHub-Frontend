<template>
  <div class="min-h-screen bg-gray-50 font-sans">
    <section class="relative overflow-hidden bg-brand-blue text-white">
      <div class="absolute inset-0 opacity-10">
        <div class="absolute -left-24 -top-24 size-80 rounded-full border-48 border-brand-yellow"></div>
        <div class="absolute -bottom-32 right-0 size-96 rounded-full bg-brand-yellow"></div>
      </div>

      <div class="relative mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div class="max-w-3xl">
          <span class="mb-5 inline-flex items-center rounded-full border border-brand-yellow/40 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-brand-yellow">
            About EventHub
          </span>
          <h1 class="text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
            We bring people together through
            <span class="text-brand-yellow">memorable experiences.</span>
          </h1>
          <p class="mt-6 max-w-2xl text-lg leading-8 text-blue-100">
            EventHub makes discovering and sharing events simple, welcoming, and exciting for every community.
          </p>
        </div>
      </div>
    </section>

    <section class="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-12 lg:py-24">
      <div class="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <p class="mb-3 text-xs font-bold uppercase tracking-[0.24em] text-brand-blue/70">Our purpose</p>
          <h2 class="text-3xl font-black text-brand-blue sm:text-4xl">More than event discovery</h2>
          <p class="mt-6 leading-8 text-gray-600">
            EventHub is a modern event management platform built around a simple idea: meaningful experiences become better when they are easy to find and easy to share.
          </p>
          <p class="mt-4 leading-8 text-gray-600">
            Whether you are organizing a workshop, launching a community gathering, or searching for your next favorite event, EventHub helps people connect with what matters to them.
          </p>
        </div>

        <div class="relative">
          <div class="absolute -inset-4 rotate-3 rounded-4xl bg-brand-yellow/30"></div>
          <div class="relative overflow-hidden rounded-4xl bg-brand-blue p-8 text-white shadow-2xl sm:p-10">
            <svg class="mb-8 size-14 text-brand-yellow" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"></path>
            </svg>
            <blockquote class="text-2xl font-bold leading-snug sm:text-3xl">
              “Great events start with a connection. We make that connection easier.”
            </blockquote>
            <div class="mt-8 h-1 w-16 rounded-full bg-brand-yellow"></div>
          </div>
        </div>
      </div>
    </section>

    <section class="bg-white py-16 lg:py-24">
      <div class="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div class="mx-auto max-w-2xl text-center">
          <p class="mb-3 text-xs font-bold uppercase tracking-[0.24em] text-brand-blue/70">What we believe</p>
          <h2 class="text-3xl font-black text-brand-blue sm:text-4xl">Built around people and possibility</h2>
        </div>

        <div class="mt-12 grid gap-6 md:grid-cols-3">
          <article class="group rounded-2xl border border-gray-100 bg-gray-50 p-8 transition duration-300 hover:-translate-y-1 hover:border-brand-yellow hover:shadow-xl">
            <div class="mb-6 grid size-12 place-items-center rounded-xl bg-brand-yellow text-brand-blue">
              <svg class="size-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
            </div>
            <h3 class="text-xl font-black text-brand-blue">Discover easily</h3>
            <p class="mt-3 leading-7 text-gray-600">Explore events, browse categories, and find experiences that match your interests.</p>
          </article>

          <article class="group rounded-2xl border border-gray-100 bg-gray-50 p-8 transition duration-300 hover:-translate-y-1 hover:border-brand-yellow hover:shadow-xl">
            <div class="mb-6 grid size-12 place-items-center rounded-xl bg-brand-yellow text-brand-blue">
              <svg class="size-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg>
            </div>
            <h3 class="text-xl font-black text-brand-blue">Create confidently</h3>
            <p class="mt-3 leading-7 text-gray-600">Give organizers the tools to present ideas, publish events, and grow their communities.</p>
          </article>

          <article class="group rounded-2xl border border-gray-100 bg-gray-50 p-8 transition duration-300 hover:-translate-y-1 hover:border-brand-yellow hover:shadow-xl">
            <div class="mb-6 grid size-12 place-items-center rounded-xl bg-brand-yellow text-brand-blue">
              <svg class="size-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
            </div>
            <h3 class="text-xl font-black text-brand-blue">Connect naturally</h3>
            <p class="mt-3 leading-7 text-gray-600">Turn shared interests into lasting relationships, conversations, and communities.</p>
          </article>
        </div>
      </div>
    </section>

    <section class="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-12 lg:py-20">
      <div class="relative overflow-hidden rounded-3xl bg-brand-blue px-6 py-12 text-center text-white shadow-xl sm:px-12 sm:py-16">
        <div class="absolute -left-10 -top-10 size-32 rounded-full border-18 border-brand-yellow/20"></div>
        <div class="relative">
          <p class="text-xs font-bold uppercase tracking-[0.24em] text-brand-yellow">Your next experience is waiting</p>
          <h2 class="mx-auto mt-4 max-w-3xl text-3xl font-black sm:text-4xl">Find an event that inspires you.</h2>
          <div class="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <NuxtLink to="/events" class="inline-flex items-center justify-center rounded-xl bg-brand-yellow px-7 py-3.5 font-bold text-brand-blue transition hover:-translate-y-0.5 hover:bg-yellow-300">
              Explore events
            </NuxtLink>
            <NuxtLink to="/events/create" class="inline-flex items-center justify-center rounded-xl border border-white/30 px-7 py-3.5 font-bold text-white transition hover:border-brand-yellow hover:text-brand-yellow">
              Host an event
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'About EventHub',
  meta: [
    {
      name: 'description',
      content: 'Learn about EventHub, a platform for discovering events, supporting organizers, and connecting communities.'
    }
  ]
})
</script>