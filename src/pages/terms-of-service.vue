<template>
  <LegalDocument
    title="Terms of Service"
    :summary="summary"
    :sections="sections"
    related-to="/privacy-policy"
    related-label="Read the Privacy Policy"
  />
</template>

<script setup lang="ts">
import LegalDocument from '../components/common/LegalDocument.vue'

const summary = 'These terms explain how to use EventHub, what attendees and organizers are responsible for, and how event listings and reservations work.'

const sections = [
  {
    id: 'accounts',
    title: 'Using EventHub',
    paragraphs: [
      'EventHub provides tools to discover events, publish listings, and reserve tickets for eligible free events. By creating an account, you agree to these terms.',
      'Provide accurate account details, keep your sign-in credentials private, and use only accounts you are authorized to access.',
    ],
  },
  {
    id: 'reservations',
    title: 'Event reservations and check-in',
    paragraphs: [
      'You can reserve a ticket for an eligible free event while registration is open. Keep your ticket code private and share it with the organizer only when checking in.',
      'Paid listings may display a price. Paid ticket checkout is currently unavailable through EventHub. Check the listing or contact the organizer for event-specific information, including any changes or cancellation arrangements.',
    ],
  },
  {
    id: 'organizers',
    title: 'Organizer responsibilities',
    paragraphs: ['Organizers are responsible for running their events, keeping listings accurate, and communicating changes to attendees. Clearly describe dates, locations, prices, and any entry conditions. Use attendee information available at check-in for administering that event.'],
  },
  {
    id: 'content',
    title: 'Content and conduct',
    paragraphs: ['You keep ownership of the content you submit. By posting it, you give EventHub permission to store and display it as needed to operate the service.'],
    items: [
      'Post content you have permission to share and respect other people’s privacy and intellectual property.',
      'Treat other users with respect. Harassment, impersonation, fraud, and deceptive listings are prohibited.',
      'Keep the service usable for others. Do not send spam, access accounts without permission, or interfere with EventHub’s operation.',
    ],
  },
  {
    id: 'service',
    title: 'Service availability and account access',
    paragraphs: [
      'Event details may change, and some features may be temporarily unavailable. Check with the organizer before making plans that depend on an event’s date, location, or entry conditions.',
      'EventHub may remove content or restrict account access when these terms are violated or when needed to protect users or the service. Any mandatory rights you have under applicable law still apply.',
    ],
  },
  {
    id: 'contact',
    title: 'Questions and updates',
    paragraphs: [
      'For questions about a specific event, use the organizer’s contact details when they are provided in the listing.',
      'EventHub will post updates to these terms on this page.',
    ],
  },
]

useSeoMeta({ title: 'Terms of Service | EventHub', description: summary })
</script>
