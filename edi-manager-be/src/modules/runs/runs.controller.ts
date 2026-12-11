import { Controller, Get, Param, Post } from '@nestjs/common';
import { RunsService } from './runs.service.js';
import { EntityNotFoundError, FailedExecutionError } from '@/shared/errors.js';
import { BadRequestException, NotFoundException } from '@/shared/exceptions.js';
import { PartialRun, Run } from './runs.types.js';

@Controller('/runs')
export class RunsController {
  constructor(private readonly runsService: RunsService) {}

  @Get()
  async getRuns(): Promise<PartialRun[]> {
    try {
      return this.runsService.getRuns();
    } catch (err) {
      if (err instanceof EntityNotFoundError)
        throw new NotFoundException(err.error);
      throw err;
    }
  }

  @Get('/:id')
  async getRun(@Param('id') id: string): Promise<Run> {
    try {
      return this.runsService.getRun(id);
    } catch (err) {
      if (err instanceof EntityNotFoundError)
        throw new NotFoundException(err.error);
      throw err;
    }
  }

  @Post('/:id/retry')
  async retryRun(@Param('id') id: string) {
    try {
      return this.runsService.retryRun(id);
    } catch (err) {
      if (err instanceof EntityNotFoundError)
        throw new NotFoundException(err.error);
      else if (err instanceof FailedExecutionError)
        throw new BadRequestException(err.error);
      throw err;
    }
  }
}
