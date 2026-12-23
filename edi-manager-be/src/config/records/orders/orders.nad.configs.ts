import { LINES_IDENTIFIERS } from '@/modules/lines/lines.constants.js';
import { OrdersNadFields } from '@/modules/parsers/factory/orders/orders.types.js';
import { TextLineConfig } from '@/modules/parsers/parsers.types.js';

export const ORDERS_NAD_CONFIG: TextLineConfig<OrdersNadFields> = {
  length: 305,
  identifier: LINES_IDENTIFIERS.RECEIVER_INFORMATION,
  fields: {
    lineIdentifier: {
      start: 0,
      length: 3,
      type: { slug: 'STRING', in: ['NAD'] },
      required: true,
      slug: 'TIPOREC',
    },
    ediCode: {
      start: 3,
      length: 17,
      type: { slug: 'STRING' },
      required: true,
      slug: 'CODCONS',
    },
    ediCodeType: {
      start: 20,
      length: 3,
      type: { slug: 'STRING', in: ['ZZ', '14', 'VA', '91', '92'] },
      required: true,
      slug: 'QCODCONS',
    },
    businessName: {
      start: 23,
      length: 70,
      type: { slug: 'STRING' },
      required: false,
      slug: 'RAGSOCD',
    },
    address: {
      start: 93,
      length: 70,
      type: { slug: 'STRING' },
      required: false,
      slug: 'INDIRD',
    },
    city: {
      start: 163,
      length: 35,
      type: { slug: 'STRING' },
      required: false,
      slug: 'CITTAD',
    },
    province: {
      start: 198,
      length: 9,
      type: { slug: 'STRING' },
      required: false,
      slug: 'PROVD',
    },
    postalCode: {
      start: 207,
      length: 9,
      type: { slug: 'STRING' },
      required: false,
      slug: 'CAPD',
    },
    country: {
      start: 216,
      length: 3,
      type: { slug: 'STRING' },
      required: false,
      slug: 'NAZIOD',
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
