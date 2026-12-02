import { FlowOperations, Unions } from '@/constants/flows.constants'
import type { FlowSerialized } from '@/types/flows.types'

export const getUnionLabel = (flow: FlowSerialized): string => {
  return Unions.find((union) => union.value === flow.union)?.label ?? flow.union
}

export const getOperationLabel = (flow: FlowSerialized): string => {
  return (
    FlowOperations.find((operation) => operation.value === flow.operation)?.label ?? flow.operation
  )
}
