// Issue schema - 4.7 Guest issues

import { list } from '@keystone-6/core'
import { allowAll } from '@keystone-6/core/access'
import { text, relationship, timestamp, select } from '@keystone-6/core/fields'

export const issuePriority = {
  low: 'low',
  medium: 'medium',
  high: 'high',
  urgent: 'urgent',
} as const

export const issueStatus = {
  open: 'open',
  in_progress: 'in_progress',
  resolved: 'resolved',
} as const

export const Issue = list({
  access: allowAll,
  fields: {
    booking: relationship({
      ref: 'Booking',
      many: false,
    }),
    guest: relationship({
      ref: 'Guest',
      many: false,
    }),
    title: text({ validation: { isRequired: true } }),
    description: text({ ui: { displayMode: 'textarea' } }),
    priority: select({
      type: 'enum',
      options: [
        { label: 'Low', value: issuePriority.low },
        { label: 'Medium', value: issuePriority.medium },
        { label: 'High', value: issuePriority.high },
        { label: 'Urgent', value: issuePriority.urgent },
      ],
      defaultValue: issuePriority.medium,
    }),
    status: select({
      type: 'enum',
      options: [
        { label: 'Open', value: issueStatus.open },
        { label: 'In Progress', value: issueStatus.in_progress },
        { label: 'Resolved', value: issueStatus.resolved },
      ],
      defaultValue: issueStatus.open,
    }),
    resolution: text({ ui: { displayMode: 'textarea' } }),
    reportedAt: timestamp({ defaultValue: { kind: 'now' } }),
    resolvedAt: timestamp(),
  },
})
