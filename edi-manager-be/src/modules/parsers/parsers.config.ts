import {
  ORDERS_CONFIGS,
  ORDERS_POSSIBLE_LINES,
} from '../../config/records/orders/orders.configs.js';
import { EdiRecordType, LineIdentifier } from '../lines/lines.types.js';
import { TextLineConfig } from './parsers.types.js';

export const PARSERS_CONFIG: Partial<
  Record<
    EdiRecordType,
    {
      recordConfig: TextLineConfig<string>[];
      possibleLines: LineIdentifier[];
    }
  >
> = {
  ORDERS: {
    recordConfig: ORDERS_CONFIGS,
    possibleLines: ORDERS_POSSIBLE_LINES,
  },
};
