import { Flow } from '../flows/flows.types.js';
import { ParsedMessageData } from '../parsers/parsers.types.js';

export interface Writer {
  writeMessageData(messageData: ParsedMessageData, flow: Flow): Promise<void>;
}
