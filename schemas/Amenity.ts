// Amenity schema - 4.2 Simple tag list for amenities

import { list } from '@keystone-6/core'
import { allowAll } from '@keystone-6/core/access'
import { text } from '@keystone-6/core/fields'
import { adminOnly } from './access'

export const Amenity = list({
  access: {
    operation: allowAll,
    ...adminOnly,
  },
  fields: {
    name: text({ validation: { isRequired: true } }),
  },
})
