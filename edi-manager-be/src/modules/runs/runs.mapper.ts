import { Injectable } from '@nestjs/common';
import { Run, RunDto } from './runs.types.js';

@Injectable()
export class RunsMapper {
  toDto(run: Run): RunDto {
    return {
      id: run.id,
      createdAt: run.createdAt,
      updatedAt: run.updatedAt,
      status: run.status,
      flow: run.flow,
      filesCount: run.filesCount,
      erroredFilesCount: run.errorMessages?.length ?? 0,
    };
  }
}
