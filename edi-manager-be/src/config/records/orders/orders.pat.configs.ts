import { LINES_IDENTIFIERS } from '@/modules/lines/lines.constants.js';
import { OrdersPatFields } from '@/modules/parsers/factory/orders/orders.types.js';
import { TextLineConfig } from '@/modules/parsers/parsers.types.js';

export const ORDERS_PAT_CONFIG: TextLineConfig<OrdersPatFields> = {
  length: 198,
  identifier: LINES_IDENTIFIERS.PAYMENT_INFORMATION,
  fields: {
    lineIdentifier: {
      start: 0,
      length: 3,
      type: { slug: 'STRING', in: ['PAT'] },
      required: true,
      slug: 'TIPOREC',
    },
    conditionsType: {
      start: 3,
      length: 3,
      type: {
        slug: 'STRING',
        in: ['20', '21', '22', '10E'],
      },
      required: true,
      slug: 'TIPOCOND',
    },
    dueDate: {
      start: 6,
      length: 8,
      type: { slug: 'DATE' },
      required: true,
      slug: 'DATASCAD',
    },
    termsReference: {
      start: 14,
      length: 3,
      type: { slug: 'STRING', in: ['1', '5', '9', '21', '66', '70', '81'] },
      required: false,
      slug: 'RIFTERMP',
    },
    timeReference: {
      start: 17,
      length: 3,
      type: { slug: 'STRING', in: ['1', '3', '6', '7', '12E'] },
      required: false,
      slug: 'RELTERMP',
    },
    timeUnit: {
      start: 20,
      length: 3,
      type: { slug: 'STRING', in: ['D', 'W', 'M', 'Y'] },
      required: false,
      slug: 'UNTEMP',
    },
    timeUnitAmount: {
      start: 23,
      length: 3,
      type: { slug: 'NUMBER', decimals: 0 },
      required: false,
      slug: 'NUNTEMP',
    },
    amount: {
      start: 26,
      length: 16,
      type: { slug: 'NUMBER', decimals: 3 },
      required: true,
      slug: 'IMPORTO',
    },
    currencyCode: {
      start: 42,
      length: 3,
      type: { slug: 'STRING' },
      required: false,
      slug: 'DIVISA',
    },
    percentage: {
      start: 45,
      length: 7,
      type: { slug: 'NUMBER', decimals: 4 },
      required: false,
      slug: 'PERC',
    },
    description: {
      start: 52,
      length: 33,
      type: { slug: 'STRING' },
      required: false,
      slug: 'DESCRIZ',
    },
    bankCode: {
      start: 87,
      length: 35,
      type: { slug: 'STRING' },
      required: false,
      slug: 'BANCACOD',
    },
    bankDescription: {
      start: 122,
      length: 35,
      type: { slug: 'STRING' },
      required: false,
      slug: 'BANCADESC',
    },
    factor: {
      start: 157,
      length: 35,
      type: { slug: 'STRING' },
      required: false,
      slug: 'FACTOR',
    },
    paymentCode: {
      start: 192,
      length: 3,
      type: { slug: 'STRING', in: ['1', '35'] },
      required: false,
      slug: 'CODPAG',
    },
    paymentsMethod: {
      start: 195,
      length: 3,
      type: {
        slug: 'STRING',
        in: ['10', '20', '23', '30', '31', '42', '70', '15E', '74', '97'],
      },
      required: false,
      slug: 'MEZZOPAG',
    },
  },
};
