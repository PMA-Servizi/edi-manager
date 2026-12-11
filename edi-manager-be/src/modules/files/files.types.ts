import { FetchSource } from '../fetchers/fetchers.types.js';
import { Message } from '../messages/messages.types.js';
import { MiniRun } from '../runs/runs.types.js';

export type FileStatus = 'success' | 'fail' | 'processing' | 'edited';

export interface File {
  id: string;
  createdAt: Date;
  filename: string;
  status: FileStatus;
  source: FetchSource;
  errorMessages: readonly string[] | null;
  messages: Message[];
  run: MiniRun;
}

export interface PartialFile {
  id: string;
  createdAt: Date;
  filename: string;
  status: FileStatus;
  source: FetchSource;
  messages: Message[];
  errorMessages: readonly string[] | null;
}

export interface MiniFile {
  id: string;
  createdAt: Date;
  filename: string;
  status: FileStatus;
  source: FetchSource;
}

export interface CreateFileBody {
  filename: string;
  status?: FileStatus;
  source: FetchSource;
  errorMessages?: string[];
  runId: string;
}

export interface UpdateFileBody {
  status: FileStatus;
  errorMessages?: string[] | null;
}
