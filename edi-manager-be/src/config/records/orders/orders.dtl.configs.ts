import { LINES_IDENTIFIERS } from '@/modules/lines/lines.constants.js';
import { LineConfig } from '@/modules/lines/lines.types.js';
import { OrdersDtlFields } from '@/modules/parsers/factory/orders/orders.types.js';

export const ORDERS_DTL_CONFIG: LineConfig<OrdersDtlFields> = {
  length: 48,
  identifier: LINES_IDENTIFIERS.LINE_DELIVERY_POINT_DATE_INFORMATION,
  fields: {
    lineIdentifier: {
      start: 0,
      length: 3,
      type: { slug: 'STRING', in: ['DTL'] },
      required: true,
    },
    deliveryDate: {
      start: 3,
      length: 8,
      type: { slug: 'STRING' },
      required: true,
    },
    deliveryTime: {
      start: 11,
      length: 4,
      type: { slug: 'STRING' },
      required: false,
    },
    deliveryDateType: {
      start: 15,
      length: 3,
      type: { slug: 'STRING', in: ['002', '064', '069'] },
      required: true,
    },
    secondaryDeliveryDate: {
      start: 18,
      length: 8,
      type: { slug: 'STRING' },
      required: false,
    },
    secondaryDeliveryTime: {
      start: 26,
      length: 4,
      type: { slug: 'STRING' },
      required: false,
    },
    secondaryDeliveryDateType: {
      start: 30,
      length: 3,
      type: { slug: 'STRING', in: ['063'] },
      required: false,
    },
    deliveryQuantity: {
      start: 33,
      length: 15,
      type: { slug: 'NUMBER', decimals: 3 },
      required: false,
    },
  },
};
