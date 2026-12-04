import type { CompleteLine, Line } from '@backend/modules/lines/lines.types'
import type { Serialized } from './shared.types'

export type LineDto = Serialized<Line>
export type CompleteLineDto<T extends string> = Serialized<CompleteLine<T>>
