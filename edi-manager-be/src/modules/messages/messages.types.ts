import { Line } from '../lines/lines.types.js';

export type MessageStatus = 'success' | 'fail' | 'skipped' | 'processing';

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

export interface CreateMessageBody {
  fileId: string;
}

export interface UpdateMessageBody {
  status: MessageStatus;
  errorMessages?: string[];
}
