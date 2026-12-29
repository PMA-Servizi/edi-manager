import { TextLineConfig } from '@/modules/parsers/parsers.types.js';
import { AnprodLisFields } from './anprod.types.js';
import { LINES_IDENTIFIERS } from '@/modules/lines/lines.constants.js';

export const ANPROD_LIS_CONFIG: TextLineConfig<AnprodLisFields> = {
  length: 94,
  identifier: LINES_IDENTIFIERS.SUBDETAILS_ARTICLE_INFORMATION,
  fields: {
    lineIdentifier: {
      start: 0,
      length: 3,
      type: { slug: 'STRING', in: ['LIS'] },
      required: true,
      slug: 'TIPOREC',
    },
    consumerUnitEan: {
      start: 3,
      length: 35,
      type: { slug: 'STRING' },
      required: true,
      slug: 'CODEANCU',
    },
    consumerUnitEanType: {
      start: 38,
      length: 3,
      type: { slug: 'STRING', in: ['EN', 'UP'] },
      required: true,
      slug: 'TIPCODEANCU',
    },
    supplierItemCode: {
      start: 41,
      length: 35,
      type: { slug: 'STRING' },
      required: true,
      slug: 'CDFORTU',
    },
    quantity: {
      start: 76,
      length: 15,
      type: { slug: 'NUMBER', decimals: 3 },
      required: true,
      slug: 'QTAPROD',
    },
    quantityUnit: {
      start: 91,
      length: 3,
      type: {
        slug: 'STRING',
        in: ['CT', 'PCE', 'KGM', 'MTR', 'LTR', 'CU', 'TU'],
      },
      required: true,
      slug: 'UDMQTAPROD',
    },
  },
};
