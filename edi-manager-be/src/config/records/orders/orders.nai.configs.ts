import { LINES_IDENTIFIERS } from '@/modules/lines/lines.constants.js';
import { OrdersNaiFields } from '@/modules/parsers/factory/orders/orders.types.js';
import { TextLineConfig } from '@/modules/parsers/parsers.types.js';

export const ORDERS_NAI_CONFIG: TextLineConfig<OrdersNaiFields> = {
  length: 305,
  identifier: LINES_IDENTIFIERS.HOLDER_INFORMATION,
  fields: {
    lineIdentifier: {
      start: 0,
      length: 3,
      type: { slug: 'STRING', in: ['NAI'] },
      required: true,
      slug: 'TIPOREC',
    },
    ediCode: {
      start: 3,
      length: 17,
      type: { slug: 'STRING' },
      required: true,
      slug: 'CODFATT',
    },
    ediCodeType: {
      start: 20,
      length: 3,
      type: { slug: 'STRING', in: ['ZZ', '14', 'VA', '91', '92'] },
      required: true,
      slug: 'QCODFATT',
    },
    businessName: {
      start: 23,
      length: 70,
      type: { slug: 'STRING' },
      required: true,
      slug: 'RAGSOCI',
    },
    address: {
      start: 93,
      length: 70,
      type: { slug: 'STRING' },
      required: true,
      slug: 'INDIRI',
    },
    city: {
      start: 163,
      length: 35,
      type: { slug: 'STRING' },
      required: true,
      slug: 'CITTAI',
    },
    province: {
      start: 198,
      length: 9,
      type: { slug: 'STRING' },
      required: true,
      slug: 'PROVI',
    },
    postalCode: {
      start: 207,
      length: 9,
      type: { slug: 'STRING' },
      required: false,
      slug: 'CAPI',
    },
    country: {
      start: 216,
      length: 3,
      type: { slug: 'STRING' },
      required: false,
      slug: 'NAZIOI',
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
