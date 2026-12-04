import { Controller, Get, Param } from '@nestjs/common';
import { CompleteMessage } from './messages.types.js';
import { MessagesService } from './messages.service.js';
import { NotFoundException } from '@/shared/exceptions.js';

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
}
