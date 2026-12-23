import { Module } from '@nestjs/common';
import { MessagesService } from './messages.service.js';
import { MessagesRepository } from './messages.repository.js';
import { MessagesController } from './messages.controller.js';
import { LinesModule } from '../lines/lines.module.js';
import { ParsersModule } from '../parsers/parsers.module.js';

@Module({
  controllers: [MessagesController],
  imports: [LinesModule, ParsersModule],
  providers: [MessagesService, MessagesRepository],
  exports: [MessagesService],
})
export class MessagesModule {}
