import { PartialFile } from '../files/files.types.js';
import type { PartialFlow } from '../flows/flows.types.js';

export type RunStatus = 'success' | 'fail' | 'processing';

export interface Run {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  status: RunStatus;
  flow: PartialFlow;
  errorMessages: readonly string[] | null;
  files: PartialFile[];
}

export interface PartialRun {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  status: RunStatus;
  flow: PartialFlow;
  erroredFilesCount: number;
  editedFilesCount: number;
  filesCount: number;
}

export interface MiniRun {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  status: RunStatus;
}

export interface CreateRunBody {
  status?: RunStatus;
  errorMessages?: string[] | null;
  flowId: string;
}
export type UpdateRunBody = Partial<CreateRunBody>;
