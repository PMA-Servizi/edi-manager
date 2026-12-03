import { api } from '@/services/api.service'
import type { CompleteMessageDto } from '@/types/messages.types'

class MessagesRepository {
  async get(id: string): Promise<CompleteMessageDto> {
    const response = await api.get<CompleteMessageDto>(`/messages/${id}`)
    return response.data
  }
}
export const messagesRepository = new MessagesRepository()
