import type { Flow, PartialFlow } from '../flows/flows.types.js';

export type RunStatus = 'success' | 'fail' | 'processing';

export interface Run {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  status: RunStatus;
  flow: Flow;
  errorMessages: readonly string[] | null;
  filesCount: number;
}

export interface PartialRun {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  status: RunStatus;
  errorMessages: readonly string[] | null;
}

export interface CreateRunBody {
  status?: RunStatus;
  errorMessages?: string[];
  flowId: string;
}
export type UpdateRunBody = Partial<CreateRunBody>;

export interface RunDto {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  status: RunStatus;
  flow: Flow;
  erroredFilesCount: number;
  filesCount: number;
}
