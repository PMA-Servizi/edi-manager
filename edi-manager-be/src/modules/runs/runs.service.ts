import { Injectable } from '@nestjs/common';
import { RunsRepository } from './runs.repository.js';
import type {
  CreateRunBody,
  MiniRun,
  PartialRun,
  Run,
  UpdateRunBody,
} from './runs.types.js';
import { EntityNotFoundError } from '@/shared/errors.js';

@Injectable()
export class RunsService {
  constructor(private readonly runsRepository: RunsRepository) {}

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
}
