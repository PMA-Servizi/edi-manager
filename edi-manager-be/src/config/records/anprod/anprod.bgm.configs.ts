import { LINES_IDENTIFIERS } from '@/modules/lines/lines.constants.js';
import { TextLineConfig } from '@/modules/parsers/parsers.types.js';
import { AnprodBgmFields } from './anprod.types.js';

export const ANPROD_BGM_CONFIG: TextLineConfig<AnprodBgmFields> = {
  length: 174,
  identifier: LINES_IDENTIFIERS.BEGIN_MESSAGE,
  fields: {
    lineIdentifier: {
      start: 0,
      length: 3,
      type: { slug: 'STRING', in: ['BGM'] },
      required: true,
      slug: 'TIPOREC',
    },
    senderEdiCode: {
      start: 3,
      length: 35,
      type: { slug: 'STRING' },
      required: true,
      slug: 'ID-EDI-MITT-1',
    },
    senderEdiCodeType: {
      start: 38,
      length: 4,
      type: { slug: 'STRING' },
      required: true,
      slug: 'ID-EDI-MITT-2',
    },
    senderReverseRoutingEdiCode: {
      start: 42,
      length: 14,
      type: { slug: 'STRING' },
      required: false,
      slug: 'ID-EDI-MITT-3',
    },
    receiverEdiCode: {
      start: 56,
      length: 35,
      type: { slug: 'STRING' },
      required: true,
      slug: 'ID-EDI-DEST-1',
    },
    receiverEdiCodeType: {
      start: 91,
      length: 4,
      type: { slug: 'STRING' },
      required: false,
      slug: 'ID-EDI-DEST-2',
    },
    receiverReverseRoutingEdiCode: {
      start: 95,
      length: 14,
      type: { slug: 'STRING' },
      required: false,
      slug: 'ID-EDI-DEST-3',
    },
    ediRecordType: {
      start: 109,
      length: 6,
      type: { slug: 'STRING', in: ['ANPROD'] },
      required: true,
      slug: 'TIPODOC',
    },
    documentId: {
      start: 115,
      length: 35,
      type: { slug: 'STRING' },
      required: true,
      slug: 'NUMDOC',
    },
    date: {
      start: 150,
      length: 8,
      type: { slug: 'DATE' },
      required: true,
      slug: 'DATADOC',
    },
    time: {
      start: 158,
      length: 4,
      type: { slug: 'TIME' },
      required: false,
      slug: 'ORADOC',
    },
    validityDate: {
      start: 150,
      length: 8,
      type: { slug: 'DATE' },
      required: false,
      slug: 'DATADOC',
    },
    validityTime: {
      start: 158,
      length: 4,
      type: { slug: 'TIME' },
      required: false,
      slug: 'ORADOC',
    },
  },
};
