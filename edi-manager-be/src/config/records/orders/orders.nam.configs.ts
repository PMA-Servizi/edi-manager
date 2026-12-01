import { LINES_IDENTIFIERS } from '@/modules/lines/lines.constants.js';
import { LineConfig } from '@/modules/lines/lines.types.js';
import { OrdersNamFields } from '@/modules/parsers/factory/orders/orders.types.js';

export const ORDERS_NAM_CONFIG: LineConfig<OrdersNamFields> = {
  length: 305,
  identifier: LINES_IDENTIFIERS.DELIVERY_WAREHOUSE_INFORMATION,
  fields: {
    lineIdentifier: {
      start: 0,
      length: 3,
      type: { slug: 'STRING', in: ['NAM'] },
      required: true,
    },
    ediCode: {
      start: 3,
      length: 17,
      type: { slug: 'STRING' },
      required: true,
    },
    ediCodeType: {
      start: 20,
      length: 3,
      type: { slug: 'STRING', in: ['ZZ', '14', 'VA', '91', '92'] },
      required: true,
    },
    businessName: {
      start: 23,
      length: 70,
      type: { slug: 'STRING' },
      required: false,
    },
    address: {
      start: 93,
      length: 70,
      type: { slug: 'STRING' },
      required: false,
    },
    city: {
      start: 163,
      length: 35,
      type: { slug: 'STRING' },
      required: false,
    },
    province: {
      start: 198,
      length: 9,
      type: { slug: 'STRING' },
      required: false,
    },
    postalCode: {
      start: 207,
      length: 9,
      type: { slug: 'STRING' },
      required: false,
    },
    country: {
      start: 216,
      length: 3,
      type: { slug: 'STRING' },
      required: false,
    },
    lineFiller: {
      start: 219,
      length: 86,
      type: { slug: 'STRING' },
      required: false,
    },
  },
};
