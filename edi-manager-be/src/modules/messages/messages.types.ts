import { MiniFile } from '../files/files.types.js';
import { PartialFlow } from '../flows/flows.types.js';
import { Line } from '../lines/lines.types.js';
import { MiniRun } from '../runs/runs.types.js';

export type MessageStatus =
  'success' | 'fail' | 'skipped' | 'processing' | 'edited';

export interface CompleteMessage {
  id: string;
  createdAt: Date;
  status: MessageStatus;
  errorMessages: readonly string[] | null;
  lines: Line[];
  file: MiniFile;
  run: MiniRun;
  flow: PartialFlow;
}

export interface Message {
  id: string;
  createdAt: Date;
  status: MessageStatus;
  errorMessages: readonly string[] | null;
  lines: Line[];
}

export interface PartialMessage {
  id: string;
  createdAt: Date;
  status: MessageStatus;
}

export interface CreatePartialMessageBody {
  fileId: string;
}

export interface CreateMessageBody {
  fileId: string;
  lines: string[];
}

export interface UpdateMessageBody {
  status: MessageStatus;
  errorMessages?: string[];
}
