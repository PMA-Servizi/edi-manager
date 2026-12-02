import { Module } from '@nestjs/common';
import { RunsRepository } from './runs.repository.js';
import { RunsService } from './runs.service.js';
import { RunsController } from './runs.controller.js';
import { RunsMapper } from './runs.mapper.js';

@Module({
  controllers: [RunsController],
  providers: [RunsService, RunsRepository, RunsMapper],
  exports: [RunsService],
})
export class RunsModule {}
