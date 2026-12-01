import { LINES_IDENTIFIERS } from '@/modules/lines/lines.constants.js';
import { LineConfig } from '@/modules/lines/lines.types.js';
import { OrdersLocFields } from '@/modules/parsers/factory/orders/orders.types.js';

export const ORDERS_LOC_CONFIG: LineConfig<OrdersLocFields> = {
  length: 237,
  identifier: LINES_IDENTIFIERS.FINAL_DELIVERY_POINT_INFORMATION,
  fields: {
    lineIdentifier: {
      start: 0,
      length: 3,
      type: { slug: 'STRING', in: ['LOC'] },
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
      type: { slug: 'STRING', in: ['14', 'VA', '91', '92', 'ZZ'] },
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
    splitQuantity: {
      start: 219,
      length: 15,
      type: { slug: 'NUMBER', decimals: 3 },
      required: true,
    },
    splitQuantityUnit: {
      start: 234,
      length: 3,
      type: {
        slug: 'STRING',
        in: ['CT', 'PCE', 'KGM', 'MTR', 'LTR', 'CU', 'TU'],
      },
      required: false,
    },
  },
};
