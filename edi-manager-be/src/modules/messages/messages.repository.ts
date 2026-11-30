import { Injectable } from '@nestjs/common';
import {
  CreateMessageBody,
  Message,
  PartialMessage,
} from './messages.types.js';
import { db } from '@/prisma/db.js';

@Injectable()
export class MessagesRepository {
  async createMessages(
    messages: CreateMessageBody[],
  ): Promise<PartialMessage[]> {
    return await db.orm.public.Messages.createAll(messages);
  }

  async getMessage(messageId: string): Promise<Message | null> {
    return await db.orm.public.Messages.where({ id: messageId })
      .include('lines', (line) => line.orderBy((l) => l.position.asc()))
      .include('file')
      .first();
  }
}
