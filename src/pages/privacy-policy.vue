<template>
  <LegalDocument
    title="Privacy Policy"
    :summary="summary"
    :sections="sections"
    related-to="/terms-of-service"
    related-label="Read the Terms of Service"
  />
</template>

<script setup lang="ts">
import LegalDocument from '../components/common/LegalDocument.vue'

const summary = 'Learn what information EventHub collects, how it is used, and what choices you have when you browse, attend, or organize events.'

const sections = [
  {
    id: 'information',
    title: 'Information we collect',
    items: [
      'Account and profile details include your name, email address, and optional profile photo and biography. EventHub stores passwords as hashes.',
      'Event information includes the listings, images, schedules, and venue details that organizers submit.',
      'Activity includes likes, bookmarks, comments, ratings, ticket reservations, and check-in records.',
      'Session and account-recovery records help maintain sign-in and process password resets. Service logs can include account identifiers and email addresses associated with account-recovery requests.',
    ],
  },
  {
    id: 'use',
    title: 'How we use information',
    paragraphs: ['We use this information to manage accounts, display event listings, support reservations and check-in, and show activity such as saved events and ratings. We also use it to send account-related emails, troubleshoot problems, and protect accounts and the service.'],
  },
  {
    id: 'sharing',
    title: 'Who can see your information',
    items: [
      'Event listings and comments are public. Your display name appears with your comments. Public listings can also include the organizer’s name and profile photo.',
      'When an organizer checks in a ticket, EventHub shows them the attendee’s name and check-in status for that event.',
      'EventHub uses Cloudinary to store uploaded images and Resend to deliver account emails. They receive the information needed to perform those services.',
    ],
  },
  {
    id: 'browser-storage',
    title: 'Browser storage',
    paragraphs: ['EventHub stores your session token and account details in your browser’s local storage to keep you signed in. Signing out removes these entries from that browser. You can also clear them in your browser settings.'],
  },
  {
    id: 'retention',
    title: 'How long information is kept',
    paragraphs: [
      'Retention varies by record type. Account details and activity records support ongoing features such as profiles, bookmarks, ticket history, and event management.',
      'Password reset links expire one hour after they are requested.',
    ],
  },
  {
    id: 'contact',
    title: 'Your choices and privacy requests',
    paragraphs: [
      'You can edit your profile in your account settings, remove bookmarks, and sign out on a shared device.',
      'Depending on applicable law, you may be able to ask for access to your personal information, request a correction or deletion, or object to certain uses. Keep passwords and ticket codes out of any request.',
    ],
  },
]

useSeoMeta({ title: 'Privacy Policy | EventHub', description: summary })
</script>
