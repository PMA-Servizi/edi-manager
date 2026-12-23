import { LINES_IDENTIFIERS } from '@/modules/lines/lines.constants.js';
import { OrdersDtmFields } from '@/modules/parsers/factory/orders/orders.types.js';
import { TextLineConfig } from '@/modules/parsers/parsers.types.js';

export const ORDERS_DTM_CONFIG: TextLineConfig<OrdersDtmFields> = {
  length: 33,
  identifier: LINES_IDENTIFIERS.DELIVERY_DATE_INFORMATION,
  fields: {
    lineIdentifier: {
      start: 0,
      length: 3,
      type: { slug: 'STRING', in: ['DTM'] },
      required: true,
      slug: 'TIPOREC',
    },
    deliveryDate: {
      start: 3,
      length: 8,
      type: { slug: 'DATE' },
      required: true,
      slug: 'DATACONS',
    },
    deliveryTime: {
      start: 11,
      length: 4,
      type: { slug: 'TIME' },
      required: false,
      slug: 'ORACONS',
    },
    deliveryDateType: {
      start: 15,
      length: 3,
      type: { slug: 'STRING', in: ['002', '069', '064'] },
      required: true,
      slug: 'TIPODATAC',
    },
    secondaryDeliveryDate: {
      start: 18,
      length: 8,
      type: { slug: 'DATE' },
      required: false,
      slug: 'DATACON2',
    },
    secondaryDeliveryTime: {
      start: 26,
      length: 4,
      type: { slug: 'TIME' },
      required: false,
      slug: 'ORACON2',
    },
    secondaryDeliveryDateType: {
      start: 30,
      length: 3,
      type: { slug: 'STRING', in: ['063'] },
      required: false,
      slug: 'TIPODATA2',
    },
  },
};
