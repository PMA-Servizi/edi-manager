import { FlowOperations, Unions } from '@/constants/flows.constants'
import type { PartialFlowDto } from '@/types/flows.types'

export const getUnionLabel = (flow: PartialFlowDto): string => {
  return Unions.find((union) => union.value === flow.union)?.label ?? flow.union
}

export const getOperationLabel = (flow: PartialFlowDto): string => {
  return (
    FlowOperations.find((operation) => operation.value === flow.operation)?.label ?? flow.operation
  )
}
