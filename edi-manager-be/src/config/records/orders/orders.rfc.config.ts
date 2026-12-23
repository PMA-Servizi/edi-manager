import { LINES_IDENTIFIERS } from '@/modules/lines/lines.constants.js';
import { OrdersRfcFields } from '@/modules/parsers/factory/orders/orders.types.js';
import { TextLineConfig } from '@/modules/parsers/parsers.types.js';

export const ORDERS_RFC_CONFIG: TextLineConfig<OrdersRfcFields> = {
  length: 54,
  identifier: LINES_IDENTIFIERS.CONTRACT_REFERENCE_INFORMATION,
  fields: {
    lineIdentifier: {
      start: 0,
      length: 3,
      type: { slug: 'STRING', in: ['RFC'] },
      required: true,
      slug: 'TIPOREC',
    },
    contractNumber: {
      start: 3,
      length: 35,
      type: { slug: 'STRING' },
      required: true,
      slug: 'NUMCO',
    },
    contractStartDate: {
      start: 38,
      length: 8,
      type: { slug: 'DATE' },
      required: false,
      slug: 'DATAINCO',
    },
    contractEndDate: {
      start: 46,
      length: 8,
      type: { slug: 'DATE' },
      required: false,
      slug: 'DATAFICO',
    },
  },
};
