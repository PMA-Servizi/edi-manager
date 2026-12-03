import { LINES_IDENTIFIERS } from '@/modules/lines/lines.constants.js';
import { LineConfig } from '@/modules/lines/lines.types.js';
import { OrdersMoaFields } from '@/modules/parsers/factory/orders/orders.types.js';

export const ORDERS_MOA_CONFIG: LineConfig<OrdersMoaFields> = {
  length: 24,
  identifier: LINES_IDENTIFIERS.AMOUNT_INFORMATION,
  fields: {
    lineIdentifier: {
      start: 0,
      length: 3,
      type: { slug: 'STRING', in: ['MOA'] },
      required: true,
      slug: 'TIPOREC',
    },
    amountQualifier: {
      start: 3,
      length: 3,
      type: { slug: 'STRING', in: ['22'] },
      required: true,
      slug: 'RIFIMP',
    },
    amount: {
      start: 6,
      length: 15,
      type: { slug: 'NUMBER', decimals: 3 },
      required: true,
      slug: 'IMPORTO',
    },
    currencyCode: {
      start: 21,
      length: 3,
      type: { slug: 'STRING' },
      required: true,
      slug: 'DIVIMP',
    },
  },
};
