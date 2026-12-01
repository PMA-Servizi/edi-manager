import { LINES_IDENTIFIERS } from '@/modules/lines/lines.constants.js';
import { LineConfig } from '@/modules/lines/lines.types.js';
import { OrdersCntFields } from '@/modules/parsers/factory/orders/orders.types.js';

export const ORDERS_CNT_CONFIG: LineConfig<OrdersCntFields> = {
  length: 36,
  identifier: LINES_IDENTIFIERS.SUMMARY_INFORMATION,
  fields: {
    lineIdentifier: {
      start: 0,
      length: 3,
      type: { slug: 'STRING', in: ['CNT'] },
      required: true,
    },
    totalOrderedQuantity: {
      start: 3,
      length: 15,
      type: { slug: 'NUMBER', decimals: 3 },
      required: false,
    },
    totalOrderedQuantityUnit: {
      start: 18,
      length: 3,
      type: {
        slug: 'STRING',
        in: ['CT', 'PCE', 'KGM', 'MTR', 'LTR', 'CU', 'TU'],
      },
      required: false,
    },
    totalLines: {
      start: 21,
      length: 15,
      type: { slug: 'NUMBER', decimals: 3 },
      required: false,
    },
  },
};
