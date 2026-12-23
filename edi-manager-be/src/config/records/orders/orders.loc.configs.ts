import { LINES_IDENTIFIERS } from '@/modules/lines/lines.constants.js';
import { OrdersLocFields } from '@/modules/parsers/factory/orders/orders.types.js';
import { TextLineConfig } from '@/modules/parsers/parsers.types.js';

export const ORDERS_LOC_CONFIG: TextLineConfig<OrdersLocFields> = {
  length: 237,
  identifier: LINES_IDENTIFIERS.FINAL_DELIVERY_POINT_INFORMATION,
  fields: {
    lineIdentifier: {
      start: 0,
      length: 3,
      type: { slug: 'STRING', in: ['LOC'] },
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
      type: { slug: 'STRING', in: ['14', 'VA', '91', '92', 'ZZ'] },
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
    splitQuantity: {
      start: 219,
      length: 15,
      type: { slug: 'NUMBER', decimals: 3 },
      required: true,
      slug: 'QTASPLIT',
    },
    splitQuantityUnit: {
      start: 234,
      length: 3,
      type: {
        slug: 'STRING',
        in: ['CT', 'PCE', 'KGM', 'MTR', 'LTR', 'CU', 'TU'],
      },
      required: false,
      slug: 'UDMQORD',
    },
  },
};
