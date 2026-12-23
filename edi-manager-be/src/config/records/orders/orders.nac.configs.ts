import { LINES_IDENTIFIERS } from '@/modules/lines/lines.constants.js';
import { OrdersNacFields } from '@/modules/parsers/factory/orders/orders.types.js';
import { TextLineConfig } from '@/modules/parsers/parsers.types.js';

export const ORDERS_NAC_CONFIG: TextLineConfig<OrdersNacFields> = {
  length: 305,
  identifier: LINES_IDENTIFIERS.INTERMEDIATE_COLLECTION_POINT_INFORMATION,
  fields: {
    lineIdentifier: {
      start: 0,
      length: 3,
      type: { slug: 'STRING', in: ['NAC'] },
      required: true,
      slug: 'TIPOREC',
    },
    ediCode: {
      start: 3,
      length: 17,
      type: { slug: 'STRING' },
      required: true,
      slug: 'CODMAGI',
    },
    ediCodeType: {
      start: 20,
      length: 3,
      type: { slug: 'STRING', in: ['ZZ', '14', 'VA', '91', '92'] },
      required: true,
      slug: 'QCODMAGI',
    },
    businessName: {
      start: 23,
      length: 70,
      type: { slug: 'STRING' },
      required: true,
      slug: 'RAGSOCC',
    },
    address: {
      start: 93,
      length: 70,
      type: { slug: 'STRING' },
      required: true,
      slug: 'INDIRC',
    },
    city: {
      start: 163,
      length: 35,
      type: { slug: 'STRING' },
      required: true,
      slug: 'CITTAC',
    },
    province: {
      start: 198,
      length: 9,
      type: { slug: 'STRING' },
      required: true,
      slug: 'PROVC',
    },
    postalCode: {
      start: 207,
      length: 9,
      type: { slug: 'STRING' },
      required: false,
      slug: 'CAPC',
    },
    country: {
      start: 216,
      length: 3,
      type: { slug: 'STRING' },
      required: false,
      slug: 'NAZIOC',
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
