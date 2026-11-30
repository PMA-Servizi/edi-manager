import { LINES_IDENTIFIERS } from '@/modules/lines/lines.constants.js';
import { ORDERS_BGM_CONFIG } from './orders.bgm.configs.js';
import { ORDERS_RFF_CONFIG } from './orders.rff.configs.js';

export const ORDERS_POSSIBLE_LINES = [
  LINES_IDENTIFIERS.BEGIN_MESSAGE,
  LINES_IDENTIFIERS.FACULTATIVE_RECORD_INFORMATION,
];

export const ORDERS_CONFIGS = [ORDERS_BGM_CONFIG, ORDERS_RFF_CONFIG];
