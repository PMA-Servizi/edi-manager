import { LINES_IDENTIFIERS } from '@/modules/lines/lines.constants.js';
import { LineConfig } from '@/modules/lines/lines.types.js';
import { OrdersPatFields } from '@/modules/parsers/factory/orders/orders.types.js';

export const ORDERS_PAT_CONFIG: LineConfig<OrdersPatFields> = {
  length: 198,
  identifier: LINES_IDENTIFIERS.PAYMENT_INFORMATION,
  fields: {
    lineIdentifier: {
      start: 0,
      length: 3,
      type: { slug: 'STRING', in: ['PAT'] },
      required: true,
    },
    conditionsType: {
      start: 3,
      length: 3,
      type: {
        slug: 'STRING',
        in: ['20', '21', '22', '10E'],
      },
      required: true,
    },
    dueDate: {
      start: 6,
      length: 8,
      type: { slug: 'STRING' },
      required: true,
    },
    termsReference: {
      start: 14,
      length: 3,
      type: { slug: 'STRING', in: ['1', '5', '9', '21', '66', '70', '81'] },
      required: false,
    },
    timeReference: {
      start: 17,
      length: 3,
      type: { slug: 'STRING', in: ['1', '3', '6', '7', '12E'] },
      required: false,
    },
    timeUnit: {
      start: 20,
      length: 3,
      type: { slug: 'STRING', in: ['D', 'W', 'M', 'Y'] },
      required: false,
    },
    timeUnitAmount: {
      start: 23,
      length: 3,
      type: { slug: 'NUMBER', decimals: 0 },
      required: false,
    },
    amount: {
      start: 26,
      length: 16,
      type: { slug: 'NUMBER', decimals: 3 },
      required: true,
    },
    currencyCode: {
      start: 42,
      length: 3,
      type: { slug: 'STRING' },
      required: false,
    },
    percentage: {
      start: 45,
      length: 7,
      type: { slug: 'NUMBER', decimals: 4 },
      required: false,
    },
    description: {
      start: 52,
      length: 33,
      type: { slug: 'STRING' },
      required: false,
    },
    bankCode: {
      start: 87,
      length: 35,
      type: { slug: 'STRING' },
      required: false,
    },
    bankDescription: {
      start: 122,
      length: 35,
      type: { slug: 'STRING' },
      required: false,
    },
    factor: {
      start: 157,
      length: 35,
      type: { slug: 'STRING' },
      required: false,
    },
    paymentCode: {
      start: 192,
      length: 3,
      type: { slug: 'STRING', in: ['1', '35'] },
      required: false,
    },
    paymentsMethod: {
      start: 195,
      length: 3,
      type: {
        slug: 'STRING',
        in: ['10', '20', '23', '30', '31', '42', '70', '15E', '74', '97'],
      },
      required: false,
    },
  },
};
