import { Module } from '@nestjs/common';
import { FilesService } from './files.service.js';
import { FilesRepository } from './files.repository.js';
import { MessagesModule } from '../messages/messages.module.js';

@Module({
  imports: [MessagesModule],
  providers: [FilesService, FilesRepository],
  exports: [FilesService],
})
export class FilesModule {}
