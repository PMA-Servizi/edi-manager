import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import {
  CompleteMessage,
  Message,
  type UpdateMessageContentBody,
} from './messages.types.js';
import { MessagesService } from './messages.service.js';
import { BadRequestException, NotFoundException } from '@/shared/exceptions.js';
import { UpdateMessageContentSchema } from './messages.schemas.js';

@Controller('/messages')
export class MessagesController {
  constructor(private readonly messagesSerivce: MessagesService) {}

  @Get('/:id')
  async getCompleteMessage(
    @Param('id') id: string,
  ): Promise<CompleteMessage<string>> {
    const message = await this.messagesSerivce.getCompleteMessage(id);
    if (!message)
      throw new NotFoundException({
        resource: 'MESSAGES',
        message: `Messaggio non trovato con id ${id}`,
        slug: 'NOT_FOUND',
      });
    return message;
  }

  @Post('/:id/edit')
  async updateMessageContent(
    @Param('id') id: string,
    @Body({ schema: UpdateMessageContentSchema })
    body: UpdateMessageContentBody,
  ): Promise<Message> {
    const updatedMessage = await this.messagesSerivce.updateMessageContent(
      id,
      body,
    );
    if (!updatedMessage)
      throw new BadRequestException({
        resource: 'MESSAGES',
        slug: 'BAD_REQUEST',
        message: `Errore nell'aggiornamento del messaggio con id ${id}`,
      });
    return updatedMessage;
  }
}
