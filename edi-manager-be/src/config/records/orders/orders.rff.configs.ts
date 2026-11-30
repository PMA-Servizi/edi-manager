import { LINES_IDENTIFIERS } from '@/modules/lines/lines.constants.js';
import { LineConfig } from '@/modules/lines/lines.types.js';
import { OrdersRffFields } from '@/modules/parsers/factory/orders/orders.types.js';

export const ORDERS_RFF_CONFIG: LineConfig<OrdersRffFields> = {
  length: 170,
  identifier: LINES_IDENTIFIERS.FACULTATIVE_RECORD_INFORMATION,
  fields: {
    lineIdentifier: {
      start: 0,
      length: 3,
      type: { slug: 'STRING', in: ['RFF'] },
      required: true,
    },
    promotionalFlag: {
      start: 3,
      length: 3,
      type: { slug: 'STRING', in: ['P', 'AAG', 'BID', 'VN'] },
      required: false,
    },
    supplierOrderId: {
      start: 6,
      length: 35,
      type: { slug: 'STRING' },
      required: false,
    },
    supplierOrderDate: {
      start: 41,
      length: 8,
      type: { slug: 'STRING' },
      required: false,
    },
    supplierOrderTime: {
      start: 49,
      length: 4,
      type: { slug: 'STRING' },
      required: false,
    },
    referenceOrderId: {
      start: 53,
      length: 35,
      type: { slug: 'STRING' },
      required: false,
    },
    referenceOrderDate: {
      start: 88,
      length: 8,
      type: { slug: 'STRING' },
      required: false,
    },
    referenceOrderTime: {
      start: 96,
      length: 4,
      type: { slug: 'STRING' },
      required: false,
    },
    supplierProposalId: {
      start: 100,
      length: 35,
      type: { slug: 'STRING' },
      required: false,
    },
    customerProposalId: {
      start: 135,
      length: 35,
      type: { slug: 'STRING' },
      required: false,
    },
  },
};
