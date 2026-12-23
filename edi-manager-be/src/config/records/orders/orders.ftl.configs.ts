import { LINES_IDENTIFIERS } from '@/modules/lines/lines.constants.js';
import { OrdersFtlFields } from '@/modules/parsers/factory/orders/orders.types.js';
import { TextLineConfig } from '@/modules/parsers/parsers.types.js';

export const ORDERS_FTL_CONFIG: TextLineConfig<OrdersFtlFields> = {
  length: 143,
  identifier: LINES_IDENTIFIERS.LINE_NOTES,
  fields: {
    lineIdentifier: {
      start: 0,
      length: 3,
      type: { slug: 'STRING', in: ['FTL'] },
      required: true,
      slug: 'TIPOREC',
    },
    notes: {
      start: 3,
      length: 140,
      type: { slug: 'STRING' },
      required: true,
      slug: 'NOTE',
    },
  },
};
