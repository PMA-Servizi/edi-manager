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
import { MessagesRepository } from './messages.repository.js';
import {
  FileParsingError,
  LineParsingError,
  MessageParsingError,
  MessageSkipError,
} from '@/shared/errors.js';
import { PartialFile } from '../files/files.types.js';
import { Parser, TextMessage } from '../parsers/parsers.types.js';
import { LinesService } from '../lines/lines.service.js';
import { Writer } from '../writers/writers.types.js';
import { Flow } from '../flows/flows.types.js';

@Injectable()
export class MessagesService {
  constructor(
    private readonly messagesRepository: MessagesRepository,
    private readonly linesService: LinesService,
  ) {}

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

  async updateMessageContent(
    messageId: string,
    body: UpdateMessageContentBody,
  ): Promise<Message | null> {
    return await this.messagesRepository.updateMessageContent(messageId, body);
  }

  async elaborateTextMessage({
    textMessage,
    file,
    parser,
    writer,
    flow,
  }: {
    textMessage: TextMessage;
    file: PartialFile;
    parser: Parser;
    writer: Writer;
    flow: Flow;
  }) {
    const message = await this.createMessage({
      fileId: file.id,
      lines: textMessage.lines,
    });
    await this.elaborateMessage({ message, parser, writer, flow, file });
  }

  async elaborateMessage({
    message,
    parser,
    writer,
    flow,
    file,
  }: {
    message: Message;
    parser: Parser;
    writer: Writer;
    flow: Flow;
    file: PartialFile;
  }) {
    const messageErrors: MessageParsingError[] = [];
    const messageSkips: MessageSkipError[] = [];

    try {
      const messageData = await parser.parseMessage(message);
      await writer.writeMessageData(messageData, flow, file);
    } catch (err) {
      if (err instanceof MessageSkipError) {
        messageSkips.push(err);
      } else if (err instanceof MessageParsingError) {
        if (err.errors?.length) {
          err.errors.forEach((error) =>
            messageErrors.push(new MessageParsingError(error.message)),
          );

          const errorMap: Map<string, LineParsingError[]> = new Map();
          for (const error of err.errors) {
            const value = errorMap.get(error.lineId);
            if (value && value.length) {
              errorMap.set(error.lineId, [...value, error]);
            } else errorMap.set(error.lineId, [error]);
          }
          for (const line of message.lines) {
            const errors = errorMap.get(line.id);
            if (errors) {
              await this.linesService.updateLine(line.id, {
                status: 'fail',
                errorMessages: errors.map((lineError) => lineError.message),
              });
            } else {
              await this.linesService.updateLine(line.id, {
                status: 'success',
                errorMessages: null,
              });
            }
          }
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
    } else if (messageSkips.length) {
      await this.messagesRepository.updateMessage(message.id, {
        status: 'skipped',
        errorMessages: messageSkips.map((skip) => skip.message),
      });
    } else {
      await this.updateMessage(message.id, {
        status: 'success',
        errorMessages: null,
      });
    }

    for (const line of message.lines) {
      await this.linesService.updateLine(line.id, {
        status: 'success',
        errorMessages: null,
      });
    }
  }
}
