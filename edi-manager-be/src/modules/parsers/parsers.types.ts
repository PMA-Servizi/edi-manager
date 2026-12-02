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

// TODO: complete interfaces

export interface MessageDataMap {
  ANPROD: OrdersMessageData;
  DESADV: OrdersMessageData;
  ORDERS: OrdersMessageData;
  ORDRSP: OrdersMessageData;
  PACLIS: OrdersMessageData;
  SELLIN: OrdersMessageData;
  INVSUP: OrdersMessageData;
  ORDLIS: OrdersMessageData;
  REMADV: OrdersMessageData;
  INVRPT: OrdersMessageData;
  SLSRPT: OrdersMessageData;
  PRICAT: OrdersMessageData;
  NOTACC: OrdersMessageData;
  NOTADD: OrdersMessageData;
  ORDPRP: OrdersMessageData;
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
    line: string,
    config: LineConfig<Extract<keyof TMap[K], string>>,
    identifier: LineIdentifier,
  ): TMap[K];
  parseLines(lines: Line[]): CompleteLineData<TMap>[];
}
