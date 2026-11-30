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
    senderEdiId: {
      start: 3,
      length: 35,
      type: { slug: 'STRING' },
      required: true,
    },
    senderEdiIdType: {
      start: 38,
      length: 4,
      type: { slug: 'STRING' },
      required: true,
    },
    senderReverseRoutingEdiId: {
      start: 42,
      length: 14,
      type: { slug: 'STRING' },
      required: false,
    },
    receiverEdiId: {
      start: 56,
      length: 35,
      type: { slug: 'STRING' },
      required: true,
    },
    receiverEdiIdType: {
      start: 91,
      length: 4,
      type: { slug: 'STRING' },
      required: true,
    },
    receiverReverseRoutingEdiId: {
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
