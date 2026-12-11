import { api } from '@/services/api.service'
import type { CompleteMessageDto, MessageDto } from '@/types/messages.types'
import type { UpdateMessageContentBody } from '@backend/modules/messages/messages.types'

class MessagesRepository {
  async get(id: string): Promise<CompleteMessageDto> {
    const response = await api.get<CompleteMessageDto>(`/messages/${id}`)
    return response.data
  }

  async update(id: string, body: UpdateMessageContentBody): Promise<MessageDto> {
    const response = await api.post<MessageDto>(`/messages/${id}/edit`, body)
    return response.data
  }
}
export const messagesRepository = new MessagesRepository()
