import { LINES_IDENTIFIERS } from '@/modules/lines/lines.constants.js';
import { OrdersMeaFields } from '@/modules/parsers/factory/orders/orders.types.js';
import { TextLineConfig } from '@/modules/parsers/parsers.types.js';

export const ORDERS_MEA_CONFIG: TextLineConfig<OrdersMeaFields> = {
  length: 69,
  identifier: LINES_IDENTIFIERS.MEASURE_INFORMATION,
  fields: {
    lineIdentifier: {
      start: 0,
      length: 3,
      type: { slug: 'STRING', in: ['MEA'] },
      required: true,
      slug: 'TIPOREC',
    },
    measureQualifier: {
      start: 3,
      length: 3,
      type: { slug: 'STRING', in: ['PD'] },
      required: true,
      slug: 'QUALMISURA',
    },
    dimensionType: {
      start: 6,
      length: 3,
      type: {
        slug: 'STRING',
        in: ['DI', 'DP', 'HT', 'LN', 'TH', 'AAB', 'AAA', 'WD', 'LAY', 'ULY'],
      },
      required: true,
      slug: 'IDDIMENCOD',
    },
    measureMeaning: {
      start: 9,
      length: 3,
      type: { slug: 'STRING', in: ['3', '4'] },
      required: false,
      slug: 'SIGNIMISCOD',
    },
    measureUnit: {
      start: 12,
      length: 3,
      type: {
        slug: 'STRING',
        in: ['PCE', 'MMT', 'CMT', 'MTR', 'MTK', 'MTQ', 'GRM', 'KGM', 'LTR'],
      },
      required: true,
      slug: 'QUALUNIMIS',
    },
    measureValue: {
      start: 15,
      length: 18,
      type: { slug: 'NUMBER', decimals: 3 },
      required: true,
      slug: 'VALOMISURA',
    },
    minLimit: {
      start: 33,
      length: 18,
      type: { slug: 'NUMBER', decimals: 3 },
      required: false,
      slug: 'RANGEMIN',
    },
    maxLimit: {
      start: 51,
      length: 18,
      type: { slug: 'NUMBER', decimals: 3 },
      required: false,
      slug: 'RANGEMAS',
    },
  },
};
