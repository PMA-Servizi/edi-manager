import { Injectable } from '@nestjs/common';
import {
  CompleteMessage,
  CreateMessageBody,
  CreatePartialMessageBody,
  Message,
  PartialMessage,
  UpdateMessageBody,
  UpdateMessageContentBody,
} from './messages.types.js';
import { db } from '@/prisma/db.js';
import { PARSERS_CONFIG } from '@/modules/parsers/parsers.config.js';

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

  async getCompleteMessage<T extends string>(
    messageId: string,
  ): Promise<CompleteMessage<T> | null> {
    const message = await db.orm.public.Messages.where({ id: messageId })
      .select('id', 'createdAt', 'errorMessages', 'status')
      .include('lines', (line) => line.orderBy((l) => l.position.asc()))
      .include('file', (file) =>
        file
          .select('id', 'createdAt', 'filename', 'source', 'status')
          .include('run', (run) =>
            run
              .select('id', 'createdAt', 'updatedAt', 'status')
              .include('flow', (flow) => flow.include('company')),
          ),
      )
      .first();

    if (
      !message ||
      !message.file ||
      !message.file.run ||
      !message.file.run.flow
    )
      return null;

    const {
      file: {
        run: { flow, ...restRun },
        ...restFile
      },
      lines,
      ...rest
    } = message;

    const configGroup = PARSERS_CONFIG[flow.ediRecordType]?.recordConfig;
    if (!configGroup) return null;

    const compeleteLines = lines.flatMap((line) => {
      const config = configGroup.find(
        (config) => config.identifier === line.content.slice(0, 3),
      );
      return config ? [{ ...line, config }] : [];
    });

    return {
      ...rest,
      run: restRun,
      file: restFile,
      flow,
      lines: compeleteLines,
    };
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

  async updateMessageContent(
    id: string,
    body: UpdateMessageContentBody,
  ): Promise<Message | null> {
    try {
      return await db.transaction(async (tx) => {
        for (const line of body.lines) {
          const updatedLine = await tx.orm.public.Lines.where({
            id: line.id,
          }).update({
            updatedAt: new Date(),
            content: line.content,
            status: 'edited',
          });
          if (!updatedLine) throw new Error(`Line ${line.id} not found`);
        }

        const updatedMessage = await tx.orm.public.Messages.where({ id })
          .include('lines')
          .update({
            status: 'edited',
          });
        if (!updatedMessage) throw new Error(`Message ${id} not found`);

        const updatedFile = await tx.orm.public.Files.where({
          id: updatedMessage.fileId,
        }).update({ status: 'edited' });
        if (!updatedFile)
          throw new Error(`File ${updatedMessage.fileId} not found`);

        return updatedMessage;
      });
    } catch {
      return null;
    }
  }
}
