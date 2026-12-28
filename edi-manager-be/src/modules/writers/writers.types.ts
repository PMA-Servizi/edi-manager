import { PartialFlow } from '../flows/flows.types.js';
import { ParsedMessageData } from '../parsers/parsers.types.js';

export interface Writer {
  writeMessageData(
    messageData: ParsedMessageData,
    flowId: string,
  ): Promise<void>;
}
