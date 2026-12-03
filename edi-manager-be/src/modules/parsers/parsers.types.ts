import {
  CompleteLineData,
  Line,
  LineConfig,
  LineDataMap,
  LineIdentifier,
} from '../lines/lines.types.js';
import { PartialMessage } from '../messages/messages.types.js';
import { OrdersMessageData } from './factory/orders/orders.types.js';

export interface TextMessage {
  lines: string[];
  fileId: string;
}

export interface MessageDataMap {
  ANPROD: null;
  DESADV: null;
  ORDERS: OrdersMessageData;
  ORDRSP: null;
  PACLIS: null;
  SELLIN: null;
  INVSUP: null;
  ORDLIS: null;
  REMADV: null;
  INVRPT: null;
  SLSRPT: null;
  PRICAT: null;
  NOTACC: null;
  NOTADD: null;
  ORDPRP: null;
}

export type EdiRecordType = keyof MessageDataMap;
export type MessageData = MessageDataMap[EdiRecordType];

export interface IParser<TMap extends LineDataMap> {
  recordConfig: {
    [K in keyof TMap & LineIdentifier]: LineConfig<
      Extract<keyof TMap[K], string>
    >;
  }[keyof TMap & LineIdentifier][];
  possibleLines: string[];
  ediRecordType: EdiRecordType;
  getMessages(fileId: string, content: string): TextMessage[];
  parseMessage(message: PartialMessage): Promise<MessageData>;
  parseLine<K extends keyof TMap & LineIdentifier>(
    line: Line,
    config: LineConfig<Extract<keyof TMap[K], string>>,
    identifier: LineIdentifier,
  ): TMap[K];
  parseLines(lines: Line[]): CompleteLineData<TMap>[];
}
