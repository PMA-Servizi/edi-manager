import { LINES_IDENTIFIERS } from '@/modules/lines/lines.constants.js';
import { OrdersPacFields } from '@/modules/parsers/factory/orders/orders.types.js';
import { TextLineConfig } from '@/modules/parsers/parsers.types.js';

export const ORDERS_PAC_CONFIG: TextLineConfig<OrdersPacFields> = {
  length: 30,
  identifier: LINES_IDENTIFIERS.PACKAGING_INFORMATION,
  fields: {
    lineIdentifier: {
      start: 0,
      length: 3,
      type: { slug: 'STRING', in: ['PAC'] },
      required: true,
      slug: 'TIPOREC',
    },
    packagesQuantity: {
      start: 3,
      length: 15,
      type: { slug: 'NUMBER', decimals: 3 },
      required: true,
      slug: 'QTAIMB',
    },
    packagingInfo: {
      start: 18,
      length: 3,
      type: { slug: 'STRING', in: ['50', '51', '52'] },
      required: false,
      slug: 'INFIMBACOD',
    },
    packagingConditions: {
      start: 21,
      length: 3,
      type: {
        slug: 'STRING',
        in: ['1', '2', '3', '4E', '5E', '6E', '7E'],
      },
      required: false,
      slug: 'CONIMBCOD',
    },
    packagingType: {
      start: 24,
      length: 3,
      type: {
        slug: 'STRING',
        in: ['08', '09', '201', 'PK', 'PA', 'DPE', '200', '203'],
      },
      required: false,
      slug: 'IDETIPIMB',
    },
    returnPackagingPaymentResponsibility: {
      start: 27,
      length: 3,
      type: { slug: 'STRING', in: ['1', '2', '3'] },
      required: false,
      slug: 'RESPAGIMBREST',
    },
  },
};
