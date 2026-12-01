import { LINES_IDENTIFIERS } from '@/modules/lines/lines.constants.js';
import { LineConfig } from '@/modules/lines/lines.types.js';
import { OrdersRfcFields } from '@/modules/parsers/factory/orders/orders.types.js';

export const ORDERS_RFC_CONFIG: LineConfig<OrdersRfcFields> = {
  length: 54,
  identifier: LINES_IDENTIFIERS.CONTRACT_REFERENCE_INFORMATION,
  fields: {
    lineIdentifier: {
      start: 0,
      length: 3,
      type: { slug: 'STRING', in: ['RFC'] },
      required: true,
    },
    contractNumber: {
      start: 3,
      length: 35,
      type: { slug: 'STRING' },
      required: true,
    },
    contractStartDate: {
      start: 38,
      length: 8,
      type: { slug: 'STRING' },
      required: false,
    },
    contractStartTime: {
      start: 46,
      length: 8,
      type: { slug: 'STRING' },
      required: false,
    },
  },
};
