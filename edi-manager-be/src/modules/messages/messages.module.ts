import { Module } from '@nestjs/common';
import { MessagesService } from './messages.service.js';
import { MessagesRepository } from './messages.repository.js';
import { MessagesController } from './messages.controller.js';

@Module({
  controllers: [MessagesController],
  providers: [MessagesService, MessagesRepository],
  exports: [MessagesService],
})
export class MessagesModule {}
