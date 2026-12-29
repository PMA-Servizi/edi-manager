import { TextLineConfig } from '@/modules/parsers/parsers.types.js';
import { AnprodDisFields } from './anprod.types.js';
import { LINES_IDENTIFIERS } from '@/modules/lines/lines.constants.js';

export const ANPROD_DIS_CONFIG: TextLineConfig<AnprodDisFields> = {
  length: 56,
  identifier: LINES_IDENTIFIERS.OTHER_RECEIVERS,
  fields: {
    lineIdentifier: {
      start: 0,
      length: 3,
      type: { slug: 'STRING', in: ['DIS'] },
      required: true,
      slug: 'TIPOREC',
    },
    receiverEdiCode: {
      start: 3,
      length: 35,
      type: { slug: 'STRING' },
      required: true,
      slug: 'ID-EDI-DEST-1',
    },
    receiverEdiCodeType: {
      start: 38,
      length: 4,
      type: { slug: 'STRING' },
      required: true,
      slug: 'ID-EDI-DEST-2',
    },
    receiverReverseRoutingEdiCode: {
      start: 42,
      length: 14,
      type: { slug: 'STRING' },
      required: false,
      slug: 'ID-EDI-DEST-3',
    },
  },
};
