import { Injectable } from '@nestjs/common';
import { RunsRepository } from './runs.repository.js';
import type {
  CreateRunBody,
  PartialRun,
  Run,
  RunDto,
  UpdateRunBody,
} from './runs.types.js';
import { FlowExecutionError } from '@/shared/errors.js';
import { RunsMapper } from './runs.mapper.js';

@Injectable()
export class RunsService {
  constructor(
    private readonly runsRepository: RunsRepository,
    private readonly runsMapper: RunsMapper,
  ) {}

  async getRuns(): Promise<RunDto[]> {
    return (await this.runsRepository.getRuns()).map((run) =>
      this.runsMapper.toDto(run),
    );
  }

  async createRun(body: CreateRunBody): Promise<PartialRun> {
    return await this.runsRepository.createRun(body);
  }

  async updateRun(id: string, body: UpdateRunBody): Promise<PartialRun | null> {
    const updatedRun = await this.runsRepository.updateRun(id, body);
    if (!updatedRun)
      throw new FlowExecutionError(
        `Errore nell'aggiornamento dell'esecuzione con id ${id}`,
      );
    return updatedRun;
  }

  async deleteAllRuns(): Promise<number> {
    return await this.runsRepository.deleteAllRuns();
  }
}
