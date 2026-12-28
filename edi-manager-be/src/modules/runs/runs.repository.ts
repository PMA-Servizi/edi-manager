import { Injectable } from '@nestjs/common';
import type {
  CreateRunBody,
  MiniRun,
  PartialRun,
  Run,
  UpdateRunBody,
} from './runs.types.js';
import { db } from '@/prisma/db.js';
import { EntityNotFoundError } from '@/shared/errors.js';

@Injectable()
export class RunsRepository {
  async getRuns(): Promise<PartialRun[]> {
    const runs = await db.orm.public.Runs.select(
      'id',
      'createdAt',
      'updatedAt',
      'status',
    )
      .include('files', (files) => files)
      .include('flow', (flow) => flow.include('company'))
      .orderBy((run) => run.createdAt.desc())
      .all();
    return runs.map(({ files, flow, ...run }) => {
      if (!flow)
        throw new EntityNotFoundError({
          resource: 'RUNS',
          message: `Flow non trovato per la run con id ${run.id}`,
        });
      return {
        ...run,
        flow,
        filesCount: files.length,
        erroredFilesCount: files.filter((file) => file.status === 'fail')
          .length,
        editedFilesCount: files.filter((file) => file.status === 'edited')
          .length,
      };
    });
  }

  async getRun(id: string): Promise<Run | null> {
    const run = await db.orm.public.Runs.select(
      'id',
      'createdAt',
      'updatedAt',
      'status',
      'errorMessages',
    )
      .where({ id })
      .include('files', (file) =>
        file
          .select(
            'id',
            'createdAt',
            'status',
            'errorMessages',
            'filename',
            'source',
          )
          .include('messages', (message) => message.include('lines')),
      )
      .include('flow', (flow) =>
        flow.include('company').include('lastRun').include('customers'),
      )
      .first();
    if (!run) return null;

    const { flow, ...rest } = run;
    if (!flow) return null;

    return { ...rest, flow };
  }

  async createRun(body: CreateRunBody): Promise<MiniRun> {
    return await db.orm.public.Runs.select(
      'id',
      'createdAt',
      'updatedAt',
      'status',
    ).create(body);
  }

  async updateRun(id: string, body: UpdateRunBody): Promise<MiniRun | null> {
    return await db.orm.public.Runs.where({ id })
      .select('id', 'createdAt', 'updatedAt', 'status')
      .update(body);
  }

  async deleteAllRuns(): Promise<number> {
    return await db.orm.public.Runs.where({}).deleteAndCount();
  }
}
