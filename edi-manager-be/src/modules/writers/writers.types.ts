import { ParsedMessageData } from '../parsers/parsers.types.js';

export interface Writer {
  writeMessageData(messageData: ParsedMessageData): Promise<void>;
}
