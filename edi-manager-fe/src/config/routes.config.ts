import type { Route } from '@/types/routes.types'

export const RoutesConfig = {
  HOME: { path: '/', name: 'home' },
  FLOWS: { path: '/flows', name: 'flows' },
  COMPANIES: { path: '/companies', name: 'companies' },
  CUSTOMERS: { path: '/customers', name: 'customers' },
  RUNS: { path: '/runs', name: 'runs' },
  RUN_DETAILS: { path: '/runs/:id', name: 'run-details' },
  MESSAGE_DETAILS: { path: '/messages/:id', name: 'message-details' },
} as const satisfies Record<Route, { path: string; name: string }>
