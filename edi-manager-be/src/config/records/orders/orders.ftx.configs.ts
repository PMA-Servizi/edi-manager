import { LINES_IDENTIFIERS } from '@/modules/lines/lines.constants.js';
import { OrdersFtxFields } from '@/modules/parsers/factory/orders/orders.types.js';
import { TextLineConfig } from '@/modules/parsers/parsers.types.js';

export const ORDERS_FTX_CONFIG: TextLineConfig<OrdersFtxFields> = {
  length: 216,
  identifier: LINES_IDENTIFIERS.HEADER_NOTES,
  fields: {
    lineIdentifier: {
      start: 0,
      length: 3,
      type: { slug: 'STRING', in: ['FTX'] },
      required: true,
      slug: 'TIPOREC',
    },
    notesTypes: {
      start: 3,
      length: 3,
      type: {
        slug: 'STRING',
        in: ['EUR', 'ZZZ', 'PMT', 'ZZA', 'ZZB', 'AER', 'GC'],
      },
      required: true,
      slug: 'DIVISA',
    },
    notes: {
      start: 6,
      length: 210,
      type: { slug: 'STRING' },
      required: true,
      slug: 'NOTE',
    },
  },
};
