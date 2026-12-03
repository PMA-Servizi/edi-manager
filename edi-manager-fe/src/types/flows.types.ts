import type { FlowFormSchema } from '@/schemas/flows.schemas'
import z from 'zod'
import type { Serialized } from './shared.types'
import type { Flow, PartialFlow } from '@backend/modules/flows/flows.types'

export type FlowDto = Serialized<Flow>
export type PartialFlowDto = Serialized<PartialFlow>

export type FlowForm = z.input<typeof FlowFormSchema>
export type FlowFormData = z.output<typeof FlowFormSchema>
