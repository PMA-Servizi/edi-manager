import { LINES_IDENTIFIERS } from '@/modules/lines/lines.constants.js';
import { OrdersCtaFields } from '@/modules/parsers/factory/orders/orders.types.js';
import { TextLineConfig } from '@/modules/parsers/parsers.types.js';

export const ORDERS_CTA_CONFIG: TextLineConfig<OrdersCtaFields> = {
  length: 186,
  identifier: LINES_IDENTIFIERS.CONTACT_INFORMATION,
  fields: {
    lineIdentifier: {
      start: 0,
      length: 3,
      type: { slug: 'STRING', in: ['CTA'] },
      required: true,
      slug: 'TIPOREC',
    },
    contactType: {
      start: 3,
      length: 3,
      type: { slug: 'STRING', in: ['AP', 'IC', 'OC', 'SA', 'SD'] },
      required: false,
      slug: 'FUNZCONT',
    },
    telephone: {
      start: 6,
      length: 25,
      type: { slug: 'STRING' },
      required: false,
      slug: 'TELEFONO',
    },
    fax: {
      start: 31,
      length: 25,
      type: { slug: 'STRING' },
      required: false,
      slug: 'FAX',
    },
    telex: {
      start: 56,
      length: 25,
      type: { slug: 'STRING' },
      required: false,
      slug: 'TELEX',
    },
    email: {
      start: 81,
      length: 70,
      type: { slug: 'STRING' },
      required: false,
      slug: 'EMAIL',
    },
    contactName: {
      start: 151,
      length: 35,
      type: { slug: 'STRING' },
      required: false,
      slug: 'CONTATTO',
    },
  },
};
