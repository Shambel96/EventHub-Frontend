<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
    <div class="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
      <div>
        <h1 class="text-4xl font-extrabold text-brand-blue mb-2">Explore Events</h1>
        <p class="text-gray-600 text-lg">Discover the latest events powered by Vanta Events API.</p>
      </div>
      <div>
        <NuxtLink to="/events/create" class="inline-block bg-brand-yellow text-brand-blue px-6 py-2.5 rounded-lg font-bold shadow hover:-translate-y-0.5 hover:shadow-lg transition">
          Create Event
        </NuxtLink>
      </div>
    </div>

    <!-- Discover Section -->
    <div class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-10">
      <div class="flex flex-col md:flex-row gap-4 mb-6">
        <div class="flex-1 relative">
          <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
          </div>
          <input 
            v-model="searchQuery" 
            type="text" 
            placeholder="Search events by title or description..." 
            class="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue transition font-medium"
          />
        </div>
      </div>
      
      <!-- Category Pills -->
      <div class="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
        <button 
          @click="activeCategoryFilter = 'All'"
          class="px-5 py-2 rounded-full font-bold text-sm whitespace-nowrap transition shadow-sm"
          :class="activeCategoryFilter === 'All' ? 'bg-brand-blue text-white' : 'bg-gray-100 text-gray-600 hover:bg-[#083765] hover:text-white'"
        >
          All Categories
        </button>
        <button 
          v-for="cat in categoryOptions" 
          :key="cat.id"
          @click="activeCategoryFilter = cat.id"
          class="px-5 py-2 rounded-full font-bold text-sm whitespace-nowrap transition shadow-sm"
          :class="activeCategoryFilter === cat.id ? 'bg-brand-blue text-white' : 'bg-gray-100 text-gray-600 hover:bg-[#083765] hover:text-white'"
        >
          {{ cat.name }}
        </button>
      </div>
      <p v-if="categoriesError" class="mt-2 text-sm text-gray-500">Categories could not be loaded.</p>
    </div>

    <!-- Loading State -->
    <div v-if="status === 'pending' || status === 'idle'" class="flex justify-center py-20">
      <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-blue"></div>
    </div>
    
    <!-- Error State -->
    <div v-else-if="eventsError" class="bg-red-50 text-red-600 p-4 rounded-lg flex items-center">
      <svg class="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
      {{ getApiErrorMessage(eventsError, 'Unable to load events. Please try again.') }}
    </div>
    
    <!-- Empty State -->
    <div v-else-if="!eventsPage?.items.length" class="text-center py-20 bg-gray-50 border-2 border-dashed border-gray-200 rounded-xl">
      <h3 class="text-xl font-semibold text-gray-700 mb-2">No events found</h3>
      <p class="text-gray-500">{{ search || activeCategoryFilter !== 'All' ? 'Try a different search or category.' : 'Be the first to create an exciting event!' }}</p>
    </div>

    <!-- Events Grid -->
    <div v-else class="space-y-12">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        <EventCard 
          v-for="event in eventsPage.items"
          :key="event.id" 
          :event="event" 
        />
      </div>

      <!-- Pagination Controls -->
      <nav v-if="totalPages > 1" aria-label="Events pagination" class="flex flex-col sm:flex-row justify-center items-center gap-4 pt-6 border-t border-gray-200">
        <button 
          @click="goToPage(currentPage - 1)"
          :disabled="currentPage === 1"
          class="px-5 py-2.5 rounded-xl font-bold transition flex items-center gap-2 shadow-sm"
          :class="currentPage === 1 ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-white text-brand-blue border border-gray-200 hover:bg-blue-50 hover:border-blue-200'"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path></svg>
          Previous
        </button>
        
        <div class="flex max-w-full space-x-2 overflow-x-auto py-1">
           <button 
             v-for="page in totalPages" 
             :key="page"
             @click="goToPage(page)"
             :aria-current="currentPage === page ? 'page' : undefined"
             class="min-w-[40px] h-10 px-2 rounded-lg font-bold transition flex items-center justify-center shadow-sm"
             :class="currentPage === page ? 'bg-brand-blue text-white' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'"
           >
             {{ page }}
           </button>
        </div>

        <button 
          @click="goToPage(currentPage + 1)"
          :disabled="currentPage === totalPages"
          class="px-5 py-2.5 rounded-xl font-bold transition flex items-center gap-2 shadow-sm"
          :class="currentPage === totalPages ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-white text-brand-blue border border-gray-200 hover:bg-blue-50 hover:border-blue-200'"
        >
          Next
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
        </button>
      </nav>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref, computed, watch } from 'vue';
import { useRoute } from 'vue-router';
import { useEventsStore } from '../../stores/eventsStore';
import EventCard from '../../components/EventCard.vue';
import { useApi } from '../../composables/useApi';
import { getApiErrorMessage } from '../../utils/apiHelpers';

const route = useRoute();
const eventsStore = useEventsStore();
const { $fetchNoAuth } = useApi();

const requestedPage = ref(1);
const searchQuery = ref('');
const search = ref('');
const activeCategoryFilter = ref('All');

watch(searchQuery, (value, _, onCleanup) => {
  const timeout = setTimeout(() => {
    search.value = value.trim();
  }, 250);
  onCleanup(() => clearTimeout(timeout));
});

watch([search, activeCategoryFilter], () => {
  requestedPage.value = 1;
}, { flush: 'sync' });

const { data: eventsPage, status, error: eventsError } = useAsyncData(
  'explore-events-page',
  (_, { signal }) => eventsStore.fetchEventsPage({
    page: requestedPage.value,
    search: search.value || undefined,
    categoryId: activeCategoryFilter.value === 'All' ? undefined : activeCategoryFilter.value,
  }, signal),
  { server: false, lazy: true, deep: true, watch: [requestedPage, search, activeCategoryFilter] },
);

const { data: categoryOptions, error: categoriesError } = useAsyncData(
  'explore-event-categories',
  async (_, { signal }) => {
    const response = await $fetchNoAuth<{ data: { id: string; name: string }[] }>('/categories', { signal });
    return response.data;
  },
  { server: false, lazy: true },
);

const currentPage = computed(() => eventsPage.value?.page ?? 1);
const totalPages = computed(() => eventsPage.value?.totalPages ?? 0);

const goToPage = (page: number) => {
  if (page < 1 || page > totalPages.value || page === currentPage.value) return;
  requestedPage.value = page;
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

onMounted(() => {
  if (route.query.focusSearch) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
});
</script>
