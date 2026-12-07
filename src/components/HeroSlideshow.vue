<template>
  <section aria-label="Discover events" class="relative h-[80svh] min-h-[28rem] w-full overflow-hidden bg-gray-900 font-sans">
    <transition-group name="fade" tag="div" class="w-full h-full relative">
      <div 
        v-for="(slide, index) in slides" 
        :key="slide.id"
        v-show="currentSlide === index"
        class="absolute inset-0 isolate flex flex-col items-center justify-center px-6 pb-24 pt-12 text-center md:px-24"
      >
        <img
          :src="slide.image"
          alt=""
          width="1600"
          height="900"
          :fetchpriority="index === 0 ? 'high' : 'low'"
          class="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover"
        />
        <div class="pointer-events-none absolute inset-0 -z-10 bg-linear-to-b from-slate-950/45 via-slate-950/65 to-slate-950/90"></div>

        <div class="animate-slide-up max-w-4xl">
          <h2 class="mb-5 text-4xl font-extrabold leading-tight tracking-tight text-white drop-shadow-xl sm:text-5xl lg:text-7xl">{{ slide.title }}</h2>
          <p class="mx-auto mb-8 max-w-2xl text-base leading-relaxed text-white/95 drop-shadow sm:text-lg lg:text-2xl">{{ slide.description }}</p>
          <NuxtLink :to="slide.link" class="inline-block rounded-xl bg-brand-yellow px-8 py-4 font-bold text-brand-blue shadow-xl transition duration-300 hover:-translate-y-1 hover:bg-yellow-400 md:text-lg">
            {{ slide.cta }}
          </NuxtLink>
        </div>
      </div>
    </transition-group>
    
    <!-- Controls -->
    <div class="absolute inset-x-0 bottom-8 z-20 flex justify-center">
      <button 
        v-for="(slide, index) in slides"
        :key="slide.id"
        type="button"
        :aria-label="slide.title"
        :aria-pressed="currentSlide === index"
        @click="currentSlide = index"
        class="group flex h-11 w-11 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-white"
      >
        <span
          class="h-2.5 rounded-full transition-all duration-300"
          :class="currentSlide === index ? 'w-8 bg-brand-yellow' : 'w-2.5 bg-white/60 group-hover:bg-white'"
        ></span>
      </button>
    </div>
    
    <!-- Arrows -->
    <button type="button" aria-label="Previous slide" @click="prev" class="absolute left-6 top-1/2 z-20 hidden -translate-y-1/2 rounded-full border border-white/30 bg-black/30 p-3 text-white backdrop-blur-sm transition hover:bg-black/60 md:block">
      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path></svg>
    </button>
    <button type="button" aria-label="Next slide" @click="next" class="absolute right-6 top-1/2 z-20 hidden -translate-y-1/2 rounded-full border border-white/30 bg-black/30 p-3 text-white backdrop-blur-sm transition hover:bg-black/60 md:block">
      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
    </button>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';

const currentSlide = ref(0);
let timer: ReturnType<typeof setInterval>;

const slides = [
  {
    id: 1,
    title: 'Experience Unforgettable Events',
    description: 'Join thousands of innovators and thought leaders across the globe. Get ready for seamless entry to premier events.',
    image: '/images/hero/conference.webp',
    cta: 'Explore All Events',
    link: '/events'
  },
  {
    id: 2,
    title: 'Top-Rated Local Masterclasses',
    description: 'Elevate your skills and learn directly from industry proven experts in our interactive workshops.',
    image: '/images/hero/workshop.webp',
    cta: 'Find Workshops',
    link: '/events'
  },
  {
    id: 3,
    title: 'Your Ultimate Festival Pass',
    description: 'Unlock exclusive access to top-tier music and entertainment festivals happening around you this season.',
    image: '/images/hero/festival.webp',
    cta: 'Book Now',
    link: '/events'
  }
];

const next = () => {
  currentSlide.value = (currentSlide.value + 1) % slides.length;
};

const prev = () => {
  currentSlide.value = (currentSlide.value - 1 + slides.length) % slides.length;
};

onMounted(() => {
  // Rotate every 5 seconds
  timer = setInterval(next, 5000);
});

onUnmounted(() => {
  clearInterval(timer);
});
</script>

<style scoped>
.fade-enter-active, .fade-leave-active {
  transition: opacity 1s ease-in-out;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
.animate-slide-up {
  animation: slideUp 0.8s ease-out forwards;
}
@keyframes slideUp {
  0% { opacity: 0; transform: translateY(30px); }
  100% { opacity: 1; transform: translateY(0); }
}
</style>
