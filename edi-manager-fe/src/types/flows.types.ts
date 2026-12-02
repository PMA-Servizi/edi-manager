import type { FlowFormSchema } from '@/schemas/flows.schemas'
import z from 'zod'
import type { Serialized } from './shared.types'
import type { Flow } from '@backend/modules/flows/flows.types'

export type FlowSerialized = Serialized<Flow>

export type FlowForm = z.input<typeof FlowFormSchema>
export type FlowFormData = z.output<typeof FlowFormSchema>
