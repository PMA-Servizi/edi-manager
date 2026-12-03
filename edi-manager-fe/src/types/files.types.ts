import type { MiniFile } from '@backend/modules/files/files.types'
import type { RunDto } from './runs.types'
import type { Serialized } from './shared.types'

export type FileDto = RunDto['files'][number]
export type MiniFileDto = Serialized<MiniFile>
