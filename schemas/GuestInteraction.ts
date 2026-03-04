// GuestInteraction schema - 4.8 Guest interaction history

import { list } from '@keystone-6/core'
import { allowAll } from '@keystone-6/core/access'
import { text, relationship, timestamp, select } from '@keystone-6/core/fields'
import { document } from '@keystone-6/fields-document'

export const interactionType = {
  phone: 'phone',
  email: 'email',
  in_person: 'in_person',
  note: 'note',
} as const

export const GuestInteraction = list({
  access: allowAll,
  fields: {
    guest: relationship({
      ref: 'Guest',
      many: false,
    }),
    booking: relationship({
      ref: 'Booking',
      many: false,
    }),
    type: select({
      type: 'enum',
      options: [
        { label: 'Phone Call', value: interactionType.phone },
        { label: 'Email', value: interactionType.email },
        { label: 'In Person', value: interactionType.in_person },
        { label: 'Note', value: interactionType.note },
      ],
    }),
    date: timestamp({ validation: { isRequired: true } }),
    summary: text({ validation: { isRequired: true } }),
    details: document({
      formatting: true,
      dividers: true,
    }),
    outcome: text(),
  },
})
