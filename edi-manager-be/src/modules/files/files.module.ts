import { Module } from '@nestjs/common';
import { FilesService } from './files.service.js';
import { FilesRepository } from './files.repository.js';
import { MessagesModule } from '../messages/messages.module.js';
import { ParsersModule } from '../parsers/parsers.module.js';

@Module({
  imports: [MessagesModule, ParsersModule],
  providers: [FilesService, FilesRepository],
  exports: [FilesService],
})
export class FilesModule {}
