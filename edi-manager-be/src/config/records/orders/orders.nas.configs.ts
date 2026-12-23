import { LINES_IDENTIFIERS } from '@/modules/lines/lines.constants.js';
import { OrdersNasFields } from '@/modules/parsers/factory/orders/orders.types.js';
import { TextLineConfig } from '@/modules/parsers/parsers.types.js';

export const ORDERS_NAS_CONFIG: TextLineConfig<OrdersNasFields> = {
  length: 564,
  identifier: LINES_IDENTIFIERS.PROVIDER_INFORMATION,
  fields: {
    lineIdentifier: {
      start: 0,
      length: 3,
      type: { slug: 'STRING', in: ['NAS'] },
      required: true,
      slug: 'TIPOREC',
    },
    ediCode: {
      start: 3,
      length: 17,
      type: { slug: 'STRING' },
      required: true,
      slug: 'CODFORN',
    },
    ediCodeType: {
      start: 20,
      length: 3,
      type: { slug: 'STRING', in: ['ZZ', '14', 'VA', '91', '92'] },
      required: true,
      slug: 'QCODFORN',
    },
    businessName: {
      start: 23,
      length: 70,
      type: { slug: 'STRING' },
      required: false,
      slug: 'RAGSOCF',
    },
    address: {
      start: 93,
      length: 70,
      type: { slug: 'STRING' },
      required: false,
      slug: 'INDIRF',
    },
    city: {
      start: 163,
      length: 35,
      type: { slug: 'STRING' },
      required: false,
      slug: 'CITTAF',
    },
    province: {
      start: 198,
      length: 9,
      type: { slug: 'STRING' },
      required: false,
      slug: 'PROVF',
    },
    postalCode: {
      start: 207,
      length: 9,
      type: { slug: 'STRING' },
      required: false,
      slug: 'CAPF',
    },
    country: {
      start: 216,
      length: 3,
      type: { slug: 'STRING' },
      required: false,
      slug: 'NAZIOF',
    },
    lineFiller: {
      start: 219,
      length: 345,
      type: { slug: 'STRING' },
      required: false,
      slug: 'FILLER',
    },
  },
};
