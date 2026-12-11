import { Injectable } from '@nestjs/common';
import { RunsRepository } from './runs.repository.js';
import type {
  CreateRunBody,
  MiniRun,
  PartialRun,
  Run,
  UpdateRunBody,
} from './runs.types.js';
import {
  EntityNotFoundError,
  FailedExecutionError,
  RunRetryError,
} from '@/shared/errors.js';
import { RunnersService } from '../runners/runners.service.js';

@Injectable()
export class RunsService {
  constructor(
    private readonly runsRepository: RunsRepository,
    private readonly runnersService: RunnersService,
  ) {}

  async getRuns(): Promise<PartialRun[]> {
    return await this.runsRepository.getRuns();
  }

  async getRun(id: string): Promise<Run> {
    const run = await this.runsRepository.getRun(id);
    if (!run)
      throw new EntityNotFoundError({
        resource: 'RUNS',
        message: `Esecuzione non trovata con id ${id}`,
      });
    return run;
  }

  async createRun(body: CreateRunBody): Promise<MiniRun> {
    return await this.runsRepository.createRun(body);
  }

  async updateRun(id: string, body: UpdateRunBody): Promise<MiniRun> {
    const updatedRun = await this.runsRepository.updateRun(id, body);
    if (!updatedRun)
      throw new EntityNotFoundError({
        resource: 'RUNS',
        message: `Errore nell'aggiornamento dell'esecuzione con id ${id}`,
      });
    return updatedRun;
  }

  async deleteAllRuns(): Promise<number> {
    return await this.runsRepository.deleteAllRuns();
  }

  async retryRun(runId: string) {
    const run = await this.runsRepository.getRun(runId);
    if (!run)
      throw new EntityNotFoundError({
        resource: 'RUNS',
        message: `Run con id ${runId} non trovata`,
      });
    await this.updateRun(run.id, { status: 'processing' });

    try {
      await this.runnersService.retryFlow(run.flow, run);
    } catch (err) {
      if (err instanceof RunRetryError) {
        if (err.errors) {
          await this.updateRun(run.id, {
            status: 'fail',
            errorMessages: err.errors.map((error) => error.message),
          });
        } else {
          await this.updateRun(run.id, {
            status: 'fail',
            errorMessages: [err.message],
          });
        }
        throw new FailedExecutionError({
          resource: 'RUNS',
          message: err.message,
        });
      }
      throw err;
    }

    await this.updateRun(run.id, { status: 'success', errorMessages: null });
  }
}
