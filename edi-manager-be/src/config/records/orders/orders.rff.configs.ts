import { LINES_IDENTIFIERS } from '@/modules/lines/lines.constants.js';
import { OrdersRffFields } from '@/modules/parsers/factory/orders/orders.types.js';
import { TextLineConfig } from '@/modules/parsers/parsers.types.js';

export const ORDERS_RFF_CONFIG: TextLineConfig<OrdersRffFields> = {
  length: 170,
  identifier: LINES_IDENTIFIERS.FACULTATIVE_RECORD_INFORMATION,
  fields: {
    lineIdentifier: {
      start: 0,
      length: 3,
      type: { slug: 'STRING', in: ['RFF'] },
      required: true,
      slug: 'TIPOREC',
    },
    promotionalFlag: {
      start: 3,
      length: 3,
      type: { slug: 'STRING', in: ['P', 'AAG', 'BID', 'VN'] },
      required: false,
      slug: 'FORDPROM',
    },
    supplierOrderId: {
      start: 6,
      length: 35,
      type: { slug: 'STRING' },
      required: false,
      slug: 'NUMORDF',
    },
    supplierOrderDate: {
      start: 41,
      length: 8,
      type: { slug: 'DATE' },
      required: false,
      slug: 'DATAORDF',
    },
    supplierOrderTime: {
      start: 49,
      length: 4,
      type: { slug: 'TIME' },
      required: false,
      slug: 'ORAORDF',
    },
    referenceOrderId: {
      start: 53,
      length: 35,
      type: { slug: 'STRING' },
      required: false,
      slug: 'NUMORDC',
    },
    referenceOrderDate: {
      start: 88,
      length: 8,
      type: { slug: 'DATE' },
      required: false,
      slug: 'DATAORDC',
    },
    referenceOrderTime: {
      start: 96,
      length: 4,
      type: { slug: 'TIME' },
      required: false,
      slug: 'ORAORDC',
    },
    supplierProposalId: {
      start: 100,
      length: 35,
      type: { slug: 'STRING' },
      required: false,
      slug: 'NUMPORDF',
    },
    customerProposalId: {
      start: 135,
      length: 35,
      type: { slug: 'STRING' },
      required: false,
      slug: 'NUMPORDC',
    },
  },
};
