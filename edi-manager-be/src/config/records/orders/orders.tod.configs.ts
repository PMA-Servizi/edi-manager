import { LINES_IDENTIFIERS } from '@/modules/lines/lines.constants.js';
import { OrdersTodFields } from '@/modules/parsers/factory/orders/orders.types.js';
import { TextLineConfig } from '@/modules/parsers/parsers.types.js';

export const ORDERS_TOD_CONFIG: TextLineConfig<OrdersTodFields> = {
  length: 152,
  identifier: LINES_IDENTIFIERS.DELIVERY_CONDITIONS,
  fields: {
    lineIdentifier: {
      start: 0,
      length: 3,
      type: { slug: 'STRING', in: ['TOD'] },
      required: true,
      slug: 'TIPOREC',
    },
    deliveryConditions: {
      start: 3,
      length: 3,
      type: {
        slug: 'STRING',
        in: ['2', '3'],
      },
      required: true,
      slug: 'CODCONS',
    },
    deliveryCostType: {
      start: 6,
      length: 3,
      type: {
        slug: 'STRING',
        in: ['PP', 'CC'],
      },
      required: true,
      slug: 'CODCOST',
    },
    transportConditions: {
      start: 9,
      length: 3,
      type: {
        slug: 'STRING',
      },
      required: false,
      slug: 'CODCOND',
    },
    deliveryNotes: {
      start: 12,
      length: 70,
      type: {
        slug: 'STRING',
      },
      required: true,
      slug: 'DESCOND1',
    },
    secondaryDeliveryNotes: {
      start: 82,
      length: 70,
      type: {
        slug: 'STRING',
      },
      required: true,
      slug: 'DESCOND2',
    },
  },
};
