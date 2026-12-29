import { EdiRecordType, LineIdentifier } from '../lines/lines.types.js';
import { PartialMessage } from '../messages/messages.types.js';
import {
  OrdersLineDataMap,
  OrdersMessageData,
} from '../../config/records/orders/orders.types.js';

export interface TextMessage {
  lines: string[];
  fileId: string;
}

// Parsed message
export interface ParsedMessageDataMap extends Partial<
  Record<EdiRecordType, any>
> {
  ORDERS: OrdersMessageData;
}
export type ParsedMessageData =
  ParsedMessageDataMap[keyof ParsedMessageDataMap];

// Parsed line
export interface ParsedLineDataMap extends Partial<Record<EdiRecordType, any>> {
  ORDERS: OrdersLineDataMap;
}
export type ParsedLineData = ParsedLineDataMap[keyof ParsedLineDataMap];

export type BaseLineDataValue = string | number | null | Date;
export type BaseLineData = Record<string, BaseLineDataValue>;
export type CompleteParsedLineData<T extends keyof ParsedLineDataMap> = {
  [K in keyof ParsedLineDataMap[T] & LineIdentifier]: {
    identifier: K;
    data: ParsedLineDataMap[T][K];
    position: number;
  };
}[keyof ParsedLineDataMap[T] & LineIdentifier];

// Text line config
export type TextLineFieldType =
  | { slug: 'STRING'; in?: [string, ...string[]] }
  | { slug: 'NUMBER'; decimals: number }
  | { slug: 'DATE' }
  | { slug: 'TIME' };

export interface TextLineFieldConfig {
  start: number;
  length: number;
  required: boolean;
  type: TextLineFieldType;
  slug: string;
}

export interface TextLineConfig<T extends string> {
  length: number;
  identifier: LineIdentifier;
  fields: Record<T, TextLineFieldConfig>;
}

export interface Parser {
  parseMessage(message: PartialMessage): Promise<ParsedMessageData>;
}
