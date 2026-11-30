import { Module } from '@nestjs/common';
import { LinesService } from './lines.service.js';
import { LinesRepository } from './lines.repository.js';

@Module({
  providers: [LinesService, LinesRepository],
  exports: [LinesService],
})
export class LinesModule {}
