import { Module } from '@nestjs/common';
import { RunsRepository } from './runs.repository.js';
import { RunsService } from './runs.service.js';
import { RunsController } from './runs.controller.js';
import { RunnersModule } from '../runners/runners.module.js';

@Module({
  imports: [RunnersModule],
  controllers: [RunsController],
  providers: [RunsService, RunsRepository],
  exports: [RunsService],
})
export class RunsModule {}
