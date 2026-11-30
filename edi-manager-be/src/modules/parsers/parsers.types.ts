import { CompleteLineData, Line, LineConfig } from '../lines/lines.types.js';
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

export interface IParser<TLineData> {
  recordConfig: LineConfig<Extract<keyof TLineData, string>>[];
  possibleLines: string[];
  getMessages(fileId: string, content: string): TextMessage[];
  parseMessage(message: PartialMessage): Promise<MessageData>;
  parseLine(
    line: string,
    config: LineConfig<Extract<keyof TLineData, string>>,
  ): TLineData;
  parseLines(lines: Line[]): CompleteLineData<TLineData>[];
}
