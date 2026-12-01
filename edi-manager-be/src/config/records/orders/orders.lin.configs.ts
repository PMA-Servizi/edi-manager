import { LINES_IDENTIFIERS } from '@/modules/lines/lines.constants.js';
import { LineConfig } from '@/modules/lines/lines.types.js';
import { OrdersLinFields } from '@/modules/parsers/factory/orders/orders.types.js';

export const ORDERS_LIN_CONFIG: LineConfig<OrdersLinFields> = {
  length: 286,
  identifier: LINES_IDENTIFIERS.LINE_INFORMATION,
  fields: {
    lineIdentifier: {
      start: 0,
      length: 3,
      type: { slug: 'STRING', in: ['LIN'] },
      required: true,
    },
    lineNumber: {
      start: 3,
      length: 6,
      type: { slug: 'NUMBER', decimals: 0 },
      required: true,
    },
    consumerUnitEan: {
      start: 9,
      length: 35,
      type: { slug: 'STRING' },
      required: false,
    },
    consumerUnitEanType: {
      start: 44,
      length: 3,
      type: { slug: 'STRING', in: ['EN', 'UP'] },
      required: false,
    },
    tradeUnitEan: {
      start: 47,
      length: 35,
      type: { slug: 'STRING' },
      required: false,
    },
    supplierItemCode: {
      start: 82,
      length: 35,
      type: { slug: 'STRING' },
      required: true,
    },
    distributorItemCode: {
      start: 117,
      length: 35,
      type: { slug: 'STRING' },
      required: false,
    },
    itemDescription: {
      start: 152,
      length: 35,
      type: { slug: 'STRING' },
      required: true,
    },
    promotionalFlag: {
      start: 187,
      length: 3,
      type: { slug: 'STRING', in: ['P', 'V'] },
      required: false,
    },
    orderedQuantity: {
      start: 190,
      length: 15,
      type: { slug: 'NUMBER', decimals: 3 },
      required: true,
    },
    orderedQuantityUnit: {
      start: 205,
      length: 3,
      type: {
        slug: 'STRING',
        in: ['CT', 'PCE', 'KGM', 'MTR', 'LTR', 'CU', 'TU'],
      },
      required: true,
    },
    unitPrice: {
      start: 208,
      length: 15,
      type: { slug: 'NUMBER', decimals: 3 },
      required: true,
    },
    priceType: {
      start: 223,
      length: 3,
      type: { slug: 'STRING', in: ['AAA', 'AAB'] },
      required: true,
    },
    unitPriceUnit: {
      start: 226,
      length: 3,
      type: {
        slug: 'STRING',
        in: ['CT', 'PCE', 'KGM', 'MTR', 'LTR', 'CU', 'TU'],
      },
      required: true,
    },
    consumerUnitsPerTradeUnit: {
      start: 229,
      length: 15,
      type: { slug: 'NUMBER', decimals: 3 },
      required: false,
    },
    lineActionCode: {
      start: 244,
      length: 3,
      type: { slug: 'STRING', in: ['R', 'A', 'M'] },
      required: false,
    },
    confirmedQuantity: {
      start: 247,
      length: 15,
      type: { slug: 'NUMBER', decimals: 3 },
      required: false,
    },
    confirmedQuantityUnit: {
      start: 262,
      length: 3,
      type: {
        slug: 'STRING',
        in: ['CT', 'PCE', 'KGM', 'MTR', 'LTR', 'CU', 'TU'],
      },
      required: false,
    },
    secondaryUnitPrice: {
      start: 265,
      length: 15,
      type: { slug: 'NUMBER', decimals: 3 },
      required: false,
    },
    secondaryPriceType: {
      start: 280,
      length: 3,
      type: { slug: 'STRING', in: ['AAB', 'AAA'] },
      required: false,
    },
    secondaryUnitPriceUnit: {
      start: 283,
      length: 3,
      type: {
        slug: 'STRING',
        in: ['CT', 'PCE', 'KGM', 'MTR', 'LTR', 'CU', 'TU'],
      },
      required: false,
    },
  },
};
