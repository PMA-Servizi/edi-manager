import { Injectable } from '@nestjs/common';
import {
  CreateMessageBody,
  Message,
  PartialMessage,
  UpdateMessageBody,
} from './messages.types.js';
import { MessagesRepository } from './messages.repository.js';

@Injectable()
export class MessagesService {
  constructor(private readonly messagesRepository: MessagesRepository) {}

  async createMessages(
    messages: CreateMessageBody[],
  ): Promise<PartialMessage[]> {
    return await this.messagesRepository.createMessages(messages);
  }

  async getMessage(messageId: string): Promise<Message | null> {
    return await this.messagesRepository.getMessage(messageId);
  }

  async updateMessage(
    messageId: string,
    body: UpdateMessageBody,
  ): Promise<PartialMessage | null> {
    return await this.messagesRepository.updateMessage(messageId, body);
  }
}
