import type { CompleteMessage } from '@backend/modules/messages/messages.types'
import type { FileDto } from './files.types'
import type { Serialized } from './shared.types'

export type CompleteMessageDto = Serialized<CompleteMessage<string>>
export type MessageDto = FileDto['messages'][number]
