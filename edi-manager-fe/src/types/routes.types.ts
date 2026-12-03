import type { RoutesConfig } from '@/config/routes.config'

export type Route =
  'HOME' | 'COMPANIES' | 'CUSTOMERS' | 'FLOWS' | 'RUNS' | 'RUN_DETAILS' | 'MESSAGE_DETAILS'
export type RouteName = (typeof RoutesConfig)[keyof typeof RoutesConfig]['name']
