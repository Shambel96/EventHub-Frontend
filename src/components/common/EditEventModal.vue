<template>
  <Teleport to="body">
    <dialog ref="dialog" :aria-labelledby="headingId" class="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-2xl rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-2xl backdrop:bg-slate-950/55" @cancel.prevent="requestClose">
      <form v-if="event" @submit.prevent="save">
        <header class="border-b border-slate-200 px-5 py-4 sm:px-6">
          <h2 :id="headingId" class="text-xl font-semibold tracking-tight text-brand-blue">Modify event</h2>
        </header>

        <fieldset :disabled="saving" class="grid min-w-0 gap-4 p-5 sm:grid-cols-2 sm:p-6">
          <label class="field sm:col-span-2">
            Event title
            <input v-model.trim="form.title" required autofocus>
          </label>
          <label class="field">
            Category
            <select v-model="form.categoryId" required>
              <option v-if="!categories.some(category => category.id === event.categoryId)" :value="event.categoryId">
                {{ event.category?.name || 'Current category' }}
              </option>
              <option v-for="category in categories" :key="category.id" :value="category.id">{{ category.name }}</option>
            </select>
          </label>
          <label class="field">
            Location
            <input v-model.trim="form.location">
          </label>
          <label class="field sm:col-span-2">
            Description
            <textarea v-model.trim="form.description" rows="4" required class="resize-y" />
          </label>
          <label class="field">
            Start time
            <input v-model="form.startDate" type="datetime-local">
          </label>
          <label class="field">
            End time
            <input v-model="form.endDate" type="datetime-local">
          </label>
          <label class="field sm:col-span-2">
            Ticket price (USD)
            <input v-model="form.price" type="number" min="0" step="0.01" aria-describedby="ticket-price-help">
            <span id="ticket-price-help" class="text-xs font-normal text-slate-600">Leave blank or enter zero for a free event.</span>
          </label>

          <fieldset v-if="amenitiesStore.amenities.length" class="space-y-2 sm:col-span-2">
            <legend class="text-sm font-medium">Amenities</legend>
            <div class="flex flex-wrap gap-x-4 gap-y-2">
              <label v-for="amenity in amenitiesStore.amenities" :key="amenity.id" class="inline-flex items-center gap-2 text-sm text-slate-700">
                <input v-model="form.amenityIds" type="checkbox" :value="amenity.id" class="size-4 accent-brand-blue">
                {{ amenity.name }}
              </label>
            </div>
          </fieldset>
          <p v-if="choicesError" role="status" class="text-sm text-amber-800 sm:col-span-2">{{ choicesError }}</p>
          <p v-if="saveError" role="alert" class="text-sm font-medium text-red-700 sm:col-span-2">{{ saveError }}</p>
        </fieldset>

        <footer class="sticky bottom-0 flex flex-wrap justify-end gap-2 border-t border-slate-200 bg-white px-5 py-4 sm:px-6">
          <button type="button" :disabled="saving" class="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-brand-blue hover:bg-slate-50 disabled:opacity-60" @click="requestClose">Cancel</button>
          <button type="submit" :disabled="saving" :aria-busy="saving" class="rounded-xl bg-brand-blue px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-900 disabled:opacity-60">
            {{ saving ? 'Saving…' : 'Save changes' }}
          </button>
        </footer>
      </form>
    </dialog>
  </Teleport>
</template>

<script setup lang="ts">
import type { Event, EventCategory, EventUpdate } from '../../types/event'
import { extractList } from '../../utils/apiHelpers'

const props = defineProps<{ isOpen: boolean; event: Event | null }>()
const emit = defineEmits<{ close: []; updated: [event: Event] }>()
const dialog = ref<HTMLDialogElement | null>(null)
const headingId = useId()
const eventsStore = useEventsStore()
const amenitiesStore = useAmenitiesStore()
const { $fetchNoAuth } = useApi()
const categories = ref<EventCategory[]>([])
const choicesError = ref('')
const saveError = ref('')
const saving = ref(false)

function toLocalMinutes(value?: string | null) {
  if (!value) return ''
  const date = new Date(value)
  if (!Number.isFinite(date.getTime())) return ''
  return new Date(date.getTime() - date.getTimezoneOffset() * 60_000).toISOString().slice(0, 16)
}

function getFields(event?: Event) {
  return {
    title: event?.title ?? '',
    description: event?.description ?? '',
    categoryId: event?.categoryId ?? '',
    location: event?.location ?? '',
    startDate: toLocalMinutes(event?.startDate),
    endDate: toLocalMinutes(event?.endDate),
    price: event?.price ?? '',
    amenityIds: (event?.amenities ?? []).map(({ amenityId }) => amenityId),
  }
}

const form = ref(getFields())

async function loadChoices() {
  const [categoryResult] = await Promise.allSettled([
    categories.value.length ? categories.value : $fetchNoAuth('/categories').then(extractList),
    amenitiesStore.fetchAmenities(),
  ])
  if (categoryResult.status === 'fulfilled') categories.value = categoryResult.value
  const unavailable = [
    categoryResult.status === 'rejected' ? 'categories' : '',
    !amenitiesStore.isLoaded ? 'amenities' : '',
  ].filter(Boolean)
  choicesError.value = unavailable.length ? 'Could not load ' + unavailable.join(' or ') + '.' : ''
}

watch(() => props.isOpen ? props.event : null, (event) => {
  if (!event) return
  form.value = getFields(event)
  saveError.value = ''
  choicesError.value = ''
  loadChoices()
}, { immediate: true })

watchEffect(() => {
  const element = dialog.value
  if (!element) return
  if (props.isOpen && !element.open) element.showModal()
  if (!props.isOpen && element.open) element.close()
}, { flush: 'post' })

function requestClose() {
  if (!saving.value) emit('close')
}

async function save() {
  const event = props.event
  if (!event || saving.value) return
  const original = getFields(event)
  const fields = form.value
  const changes: EventUpdate = {}
  saveError.value = ''

  if (!fields.title.trim() || !fields.description.trim()) {
    saveError.value = 'Enter a title and description.'
    return
  }

  if (fields.title !== original.title) changes.title = fields.title
  if (fields.description !== original.description) changes.description = fields.description
  if (fields.categoryId !== original.categoryId) changes.categoryId = fields.categoryId
  if (fields.location !== original.location) changes.location = fields.location || null
  if (fields.price !== original.price) {
    const price = Number(fields.price)
    changes.price = price || null
    changes.isPaid = price > 0
  }
  if (fields.startDate !== original.startDate || fields.endDate !== original.endDate) {
    const start = fields.startDate !== original.startDate
      ? (fields.startDate ? new Date(fields.startDate).toISOString() : null)
      : event.startDate
    const end = fields.endDate !== original.endDate
      ? (fields.endDate ? new Date(fields.endDate).toISOString() : null)
      : event.endDate
    if (end && (!start || Date.parse(end) <= Date.parse(start))) {
      saveError.value = 'The end time must be after the start time.'
      return
    }
    if (fields.startDate !== original.startDate) changes.startDate = start
    if (fields.endDate !== original.endDate) changes.endDate = end
  }
  if (fields.amenityIds.length !== original.amenityIds.length
    || fields.amenityIds.some(id => !original.amenityIds.includes(id))) {
    changes.amenityIds = fields.amenityIds
  }
  if (!Object.keys(changes).length) {
    requestClose()
    return
  }

  saving.value = true
  try {
    const updatedEvent = await eventsStore.updateEvent(event.id, changes)
    emit('updated', updatedEvent)
    emit('close')
  } catch (error) {
    const message = (error as { data?: { message?: string | string[] } }).data?.message
    saveError.value = (Array.isArray(message) ? message.join(' ') : message) || 'Could not save this event. Please try again.'
  } finally {
    saving.value = false
  }
}
</script>

<style scoped>
@reference "../../assets/css/tailwind.css";

.field {
  @apply grid min-w-0 gap-1.5 text-sm font-medium text-slate-800;
}

.field > :is(input, select, textarea) {
  @apply min-w-0 rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm font-normal text-slate-900 focus-visible:outline-2 focus-visible:outline-brand-blue;
}
</style>
