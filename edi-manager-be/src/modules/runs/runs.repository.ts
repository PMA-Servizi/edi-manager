import { Injectable } from '@nestjs/common';
import type {
  CreateRunBody,
  PartialRun,
  Run,
  UpdateRunBody,
} from './runs.types.js';
import { db } from '@/prisma/db.js';
import { EntityNotFoundError } from '@/shared/errors.js';

@Injectable()
export class RunsRepository {
  async getRuns(): Promise<Run[]> {
    const runs = await db.orm.public.Runs.include('files', (files) =>
      files.count(),
    )
      .include('flow', (flow) =>
        flow
          .include('customers')
          .include('company')

          .include('lastRun', (lastRun) =>
            lastRun.select(
              'id',
              'createdAt',
              'updatedAt',
              'status',
              'errorMessages',
            ),
          ),
      )
      .orderBy((run) => run.createdAt.desc())
      .all();
    return runs.map(({ flow, files, ...run }) => {
      if (!flow)
        throw new EntityNotFoundError({
          resource: 'RUNS',
          message: `Could not find the run's original flow for run ${run.id}`,
        });
      const lastRun = flow.lastRun;
      if (!lastRun && flow.lastRunId)
        throw new EntityNotFoundError({
          resource: 'RUNS',
          message: `Could not find the run's original flow for run ${run.id}`,
        });
      return { ...run, filesCount: files, flow: { ...flow, lastRun } };
    });
  }

  async createRun(body: CreateRunBody): Promise<PartialRun> {
    return await db.orm.public.Runs.create(body);
  }

  async updateRun(id: string, body: UpdateRunBody): Promise<PartialRun | null> {
    return await db.orm.public.Runs.where({ id }).update(body);
  }

  async deleteAllRuns(): Promise<number> {
    return await db.orm.public.Runs.where({}).deleteAndCount();
  }
}
