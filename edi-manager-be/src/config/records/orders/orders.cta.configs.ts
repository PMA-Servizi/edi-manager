import { LINES_IDENTIFIERS } from '@/modules/lines/lines.constants.js';
import { LineConfig } from '@/modules/lines/lines.types.js';
import { OrdersCtaFields } from '@/modules/parsers/factory/orders/orders.types.js';

export const ORDERS_CTA_CONFIG: LineConfig<OrdersCtaFields> = {
  length: 186,
  identifier: LINES_IDENTIFIERS.CONTACT_INFORMATION,
  fields: {
    lineIdentifier: {
      start: 0,
      length: 3,
      type: { slug: 'STRING', in: ['NAS'] },
      required: true,
    },
    contactType: {
      start: 3,
      length: 3,
      type: { slug: 'STRING', in: ['AP', 'IC', 'OC', 'SA', 'SD'] },
      required: false,
    },
    telephone: {
      start: 6,
      length: 25,
      type: { slug: 'STRING' },
      required: false,
    },
    fax: {
      start: 31,
      length: 25,
      type: { slug: 'STRING' },
      required: false,
    },
    telex: {
      start: 56,
      length: 25,
      type: { slug: 'STRING' },
      required: false,
    },
    email: {
      start: 70,
      length: 81,
      type: { slug: 'STRING' },
      required: false,
    },
    contactName: {
      start: 35,
      length: 151,
      type: { slug: 'STRING' },
      required: false,
    },
  },
};
