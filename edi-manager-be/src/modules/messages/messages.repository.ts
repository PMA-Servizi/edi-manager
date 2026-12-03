import { Injectable } from '@nestjs/common';
import {
  CreateMessageBody,
  CreatePartialMessageBody,
  Message,
  PartialMessage,
  UpdateMessageBody,
} from './messages.types.js';
import { db } from '@/prisma/db.js';

@Injectable()
export class MessagesRepository {
  async createMessages(
    messages: CreatePartialMessageBody[],
  ): Promise<PartialMessage[]> {
    return await db.orm.public.Messages.createAll(messages);
  }

  async createMessage(message: CreateMessageBody): Promise<Message> {
    return await db.orm.public.Messages.select(
      'id',
      'createdAt',
      'status',
      'errorMessages',
    )
      .include('lines')
      .create({
        fileId: message.fileId,
        lines: (l) =>
          l.create(
            message.lines.map((line, index) => ({
              content: line,
              position: index + 1,
            })),
          ),
      });
  }

  async getMessage(messageId: string): Promise<Message | null> {
    return await db.orm.public.Messages.select(
      'id',
      'createdAt',
      'status',
      'errorMessages',
    )
      .where({ id: messageId })
      .include('lines', (line) => line.orderBy((l) => l.position.asc()))
      .include('file')
      .first();
  }

  async updateMessage(
    id: string,
    body: UpdateMessageBody,
  ): Promise<Message | null> {
    return await db.orm.public.Messages.select(
      'id',
      'createdAt',
      'status',
      'errorMessages',
    )
      .where({ id })
      .include('lines')
      .update(body);
  }
}
