import { LINES_IDENTIFIERS } from '@/modules/lines/lines.constants.js';
import { OrdersNabFields } from '@/modules/parsers/factory/orders/orders.types.js';
import { TextLineConfig } from '@/modules/parsers/parsers.types.js';

export const ORDERS_NAB_CONFIG: TextLineConfig<OrdersNabFields> = {
  length: 305,
  identifier: LINES_IDENTIFIERS.BUYER_INFORMATION,
  fields: {
    lineIdentifier: {
      start: 0,
      length: 3,
      type: { slug: 'STRING', in: ['NAB'] },
      required: true,
      slug: 'TIPOREC',
    },
    ediCode: {
      start: 3,
      length: 17,
      type: { slug: 'STRING' },
      required: true,
      slug: 'CODBUYER',
    },
    ediCodeType: {
      start: 20,
      length: 3,
      type: { slug: 'STRING', in: ['ZZ', '14', 'VA', '91', '92'] },
      required: true,
      slug: 'QCODBUY',
    },
    businessName: {
      start: 23,
      length: 70,
      type: { slug: 'STRING' },
      required: false,
      slug: 'RAGSOCB',
    },
    address: {
      start: 93,
      length: 70,
      type: { slug: 'STRING' },
      required: false,
      slug: 'INDIRB',
    },
    city: {
      start: 163,
      length: 35,
      type: { slug: 'STRING' },
      required: false,
      slug: 'CITTAB',
    },
    province: {
      start: 198,
      length: 9,
      type: { slug: 'STRING' },
      required: false,
      slug: 'PROVB',
    },
    postalCode: {
      start: 207,
      length: 9,
      type: { slug: 'STRING' },
      required: false,
      slug: 'CAPB',
    },
    country: {
      start: 216,
      length: 3,
      type: { slug: 'STRING' },
      required: false,
      slug: 'NAZIOB',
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
