import { LINES_IDENTIFIERS } from '@/modules/lines/lines.constants.js';
import { OrdersNamFields } from '@/modules/parsers/factory/orders/orders.types.js';
import { TextLineConfig } from '@/modules/parsers/parsers.types.js';

export const ORDERS_NAM_CONFIG: TextLineConfig<OrdersNamFields> = {
  length: 305,
  identifier: LINES_IDENTIFIERS.DELIVERY_WAREHOUSE_INFORMATION,
  fields: {
    lineIdentifier: {
      start: 0,
      length: 3,
      type: { slug: 'STRING', in: ['NAM'] },
      required: true,
      slug: 'TIPOREC',
    },
    ediCode: {
      start: 3,
      length: 17,
      type: { slug: 'STRING' },
      required: true,
      slug: 'CODMAGP',
    },
    ediCodeType: {
      start: 20,
      length: 3,
      type: { slug: 'STRING', in: ['ZZ', '14', 'VA', '91', '92'] },
      required: true,
      slug: 'QCODMAGP',
    },
    businessName: {
      start: 23,
      length: 70,
      type: { slug: 'STRING' },
      required: false,
      slug: 'RAGSOCM',
    },
    address: {
      start: 93,
      length: 70,
      type: { slug: 'STRING' },
      required: false,
      slug: 'INDIRM',
    },
    city: {
      start: 163,
      length: 35,
      type: { slug: 'STRING' },
      required: false,
      slug: 'CITTAM',
    },
    province: {
      start: 198,
      length: 9,
      type: { slug: 'STRING' },
      required: false,
      slug: 'PROVM',
    },
    postalCode: {
      start: 207,
      length: 9,
      type: { slug: 'STRING' },
      required: false,
      slug: 'CAPM',
    },
    country: {
      start: 216,
      length: 3,
      type: { slug: 'STRING' },
      required: false,
      slug: 'NAZIOM',
    },
    lineFiller: {
      start: 219,
      length: 86,
      type: { slug: 'STRING' },
      required: false,
      slug: 'FILLER',
    },
  },
};
