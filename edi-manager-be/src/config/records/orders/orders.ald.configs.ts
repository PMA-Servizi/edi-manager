import { LINES_IDENTIFIERS } from '@/modules/lines/lines.constants.js';
import { LineConfig } from '@/modules/lines/lines.types.js';
import { OrdersAldFields } from '@/modules/parsers/factory/orders/orders.types.js';

export const ORDERS_ALD_CONFIG: LineConfig<OrdersAldFields> = {
  length: 88,
  identifier: LINES_IDENTIFIERS.DISCOUNT_INFORMATION,
  fields: {
    lineIdentifier: {
      start: 0,
      length: 3,
      type: { slug: 'STRING', in: ['ALD'] },
      required: true,
    },
    adjustmentIndicator: {
      start: 3,
      length: 3,
      type: { slug: 'STRING', in: ['A', 'C', 'N'] },
      required: true,
    },
    description: {
      start: 6,
      length: 35,
      type: { slug: 'STRING' },
      required: false,
    },
    sequenceIndicator: {
      start: 41,
      length: 3,
      type: { slug: 'NUMBER', decimals: 0 },
      required: false,
    },
    adjustmentType: {
      start: 44,
      length: 6,
      type: {
        slug: 'STRING',
        in: [
          'DI',
          'VAB',
          'TD',
          'PAD',
          'FC',
          'EAB',
          'AEO',
          'SIAE',
          'ABZ',
          'COB',
        ],
      },
      required: false,
    },
    amount: {
      start: 50,
      length: 16,
      type: { slug: 'NUMBER', decimals: 3 },
      required: false,
    },
    percentage: {
      start: 66,
      length: 7,
      type: { slug: 'NUMBER', decimals: 4 },
      required: false,
    },
    basePrice: {
      start: 73,
      length: 15,
      type: { slug: 'NUMBER', decimals: 3 },
      required: true,
    },
  },
};
