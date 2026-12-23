import { LINES_IDENTIFIERS } from '@/modules/lines/lines.constants.js';
import { OrdersDtlFields } from '@/modules/parsers/factory/orders/orders.types.js';
import { TextLineConfig } from '@/modules/parsers/parsers.types.js';

export const ORDERS_DTL_CONFIG: TextLineConfig<OrdersDtlFields> = {
  length: 48,
  identifier: LINES_IDENTIFIERS.LINE_DELIVERY_POINT_DATE_INFORMATION,
  fields: {
    lineIdentifier: {
      start: 0,
      length: 3,
      type: { slug: 'STRING', in: ['DTL'] },
      required: true,
      slug: 'TIPOREC',
    },
    deliveryDate: {
      start: 3,
      length: 8,
      type: { slug: 'DATE' },
      required: true,
      slug: 'DATRCONS',
    },
    deliveryTime: {
      start: 11,
      length: 4,
      type: { slug: 'TIME' },
      required: false,
      slug: 'ORARCONS',
    },
    deliveryDateType: {
      start: 15,
      length: 3,
      type: { slug: 'STRING', in: ['002', '064', '069'] },
      required: true,
      slug: 'TIPODATRC',
    },
    secondaryDeliveryDate: {
      start: 18,
      length: 8,
      type: { slug: 'DATE' },
      required: false,
      slug: 'DATRCON2',
    },
    secondaryDeliveryTime: {
      start: 26,
      length: 4,
      type: { slug: 'TIME' },
      required: false,
      slug: 'ORARCON2',
    },
    secondaryDeliveryDateType: {
      start: 30,
      length: 3,
      type: { slug: 'STRING', in: ['063'] },
      required: false,
      slug: 'TIPODATR2',
    },
    deliveryQuantity: {
      start: 33,
      length: 15,
      type: { slug: 'NUMBER', decimals: 3 },
      required: false,
      slug: 'QTACONS',
    },
  },
};
