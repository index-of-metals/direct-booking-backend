// Access control utilities

import { userRoles } from './User'

// Access control: only admins can create, update, delete
export const adminOnly = {
  create: ({ session }: { session?: { data?: { role?: string } } }) => session?.data?.role === userRoles.admin,
  update: ({ session }: { session?: { data?: { role?: string } } }) => session?.data?.role === userRoles.admin,
  delete: ({ session }: { session?: { data?: { role?: string } } }) => session?.data?.role === userRoles.admin,
}
