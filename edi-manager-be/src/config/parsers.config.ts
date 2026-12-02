import {
  BaseLineData,
  LineConfig,
  LineDataMap,
} from '@/modules/lines/lines.types.js';
import { OrdersParser } from '@/modules/parsers/factory/orders/OrdersParser.js';
import { Parser } from '@/modules/parsers/factory/Parser.js';
import { EdiRecordType } from '@/modules/parsers/parsers.types.js';
import {
  ORDERS_CONFIGS,
  ORDERS_POSSIBLE_LINES,
} from './records/orders/orders.configs.js';

// TODO: complete parsers

export const PARSERS_CONFIG: Partial<
  Record<
    EdiRecordType,
    {
      parserClass: new (
        recordConfig: LineConfig<Extract<keyof BaseLineData, string>>[],
        possibleLines: string[],
        ediRecordType: EdiRecordType,
      ) => Parser<LineDataMap>;
      recordConfig: LineConfig<Extract<keyof BaseLineData, string>>[];
      possibleLines: string[];
      ediRecordType: EdiRecordType;
    }
  >
> = {
  ORDERS: {
    parserClass: OrdersParser,
    recordConfig: ORDERS_CONFIGS,
    possibleLines: ORDERS_POSSIBLE_LINES,
    ediRecordType: 'ORDERS',
  },
};
