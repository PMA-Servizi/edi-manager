import { LINES_IDENTIFIERS } from '@/modules/lines/lines.constants.js';
import { LineConfig } from '@/modules/lines/lines.types.js';
import { OrdersBgmFields } from '@/modules/parsers/factory/orders/orders.types.js';

export const ORDERS_BGM_CONFIG: LineConfig<OrdersBgmFields> = {
  length: 171,
  identifier: LINES_IDENTIFIERS.BEGIN_MESSAGE,
  fields: {
    lineIdentifier: {
      start: 0,
      length: 3,
      type: { slug: 'STRING', in: ['BGM'] },
      required: true,
    },
    senderEdiCode: {
      start: 3,
      length: 35,
      type: { slug: 'STRING' },
      required: true,
    },
    senderEdiCodeType: {
      start: 38,
      length: 4,
      type: { slug: 'STRING' },
      required: true,
    },
    senderReverseRoutingEdiCode: {
      start: 42,
      length: 14,
      type: { slug: 'STRING' },
      required: false,
    },
    receiverEdiCode: {
      start: 56,
      length: 35,
      type: { slug: 'STRING' },
      required: true,
    },
    receiverEdiCodeType: {
      start: 91,
      length: 4,
      type: { slug: 'STRING' },
      required: true,
    },
    receiverReverseRoutingEdiCode: {
      start: 95,
      length: 14,
      type: { slug: 'STRING' },
      required: false,
    },
    ediRecordType: {
      start: 109,
      length: 6,
      type: { slug: 'STRING', in: ['ORDERS'] },
      required: true,
    },
    documentId: {
      start: 115,
      length: 35,
      type: { slug: 'STRING' },
      required: true,
    },
    date: {
      start: 150,
      length: 8,
      type: { slug: 'STRING' },
      required: true,
    },
    time: {
      start: 158,
      length: 4,
      type: { slug: 'STRING' },
      required: false,
    },
    orderType: {
      start: 168,
      length: 3,
      type: { slug: 'STRING', in: ['105'] },
      required: false,
    },
  },
};
