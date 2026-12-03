import type { PartialRun, Run } from '@backend/modules/runs/runs.types'
import type { Serialized } from './shared.types'

export type RunDto = Serialized<Run>
export type PartialRunDto = Serialized<PartialRun>
