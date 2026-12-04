import { Injectable } from '@nestjs/common';
import {
  CompleteMessage,
  CreateMessageBody,
  CreatePartialMessageBody,
  Message,
  PartialMessage,
  UpdateMessageBody,
} from './messages.types.js';
import { MessagesRepository } from './messages.repository.js';
import { FileParsingError, MessageParsingError } from '@/shared/errors.js';
import { LineDataMap } from '../lines/lines.types.js';
import { Parser } from '../parsers/factory/Parser.js';
import { PartialFile } from '../files/files.types.js';
import { TextMessage } from '../parsers/parsers.types.js';

@Injectable()
export class MessagesService {
  constructor(private readonly messagesRepository: MessagesRepository) {}

  async createMessages(
    messages: CreatePartialMessageBody[],
  ): Promise<PartialMessage[]> {
    return await this.messagesRepository.createMessages(messages);
  }

  async createMessage(message: CreateMessageBody): Promise<Message> {
    return await this.messagesRepository.createMessage(message);
  }

  async getMessage(messageId: string): Promise<Message | null> {
    return await this.messagesRepository.getMessage(messageId);
  }

  async getCompleteMessage<T extends string>(
    messageId: string,
  ): Promise<CompleteMessage<T> | null> {
    return await this.messagesRepository.getCompleteMessage(messageId);
  }

  async updateMessage(
    messageId: string,
    body: UpdateMessageBody,
  ): Promise<Message | null> {
    return await this.messagesRepository.updateMessage(messageId, body);
  }

  async elaborateMessage<TMap extends LineDataMap>({
    textMessage,
    file,
    parser,
  }: {
    textMessage: TextMessage;
    file: PartialFile;
    parser: Parser<TMap>;
  }) {
    // TODO: capire dove salvare skippedMessages
    const message = await this.createMessage({
      fileId: file.id,
      lines: textMessage.lines,
    });
    const messageErrors: MessageParsingError[] = [];

    try {
      const messageData = await parser.parseMessage(message);
      console.dir(messageData, { depth: null });

      // TODO: carica dati parsati su DB
    } catch (err) {
      if (err instanceof MessageParsingError) {
        if (err.errors?.length) {
          err.errors.forEach((error) =>
            messageErrors.push(new MessageParsingError(error.message)),
          );
        } else {
          messageErrors.push(err);
        }
      } else throw err;
    }

    if (messageErrors.length) {
      await this.updateMessage(message.id, {
        errorMessages: messageErrors.map((err) => err.message),
        status: 'fail',
      });
      throw new FileParsingError(
        `Errore nel parsing del messaggio con id ${message.id}`,
      );
    }
    await this.updateMessage(message.id, {
      status: 'success',
    });
  }
}
