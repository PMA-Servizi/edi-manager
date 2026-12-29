import { LINES_IDENTIFIERS } from '@/modules/lines/lines.constants.js';
import { TextLineConfig } from '@/modules/parsers/parsers.types.js';
import { AnprodImdFields } from './anprod.types.js';

export const ANPROD_IMD_CONFIG: TextLineConfig<AnprodImdFields> = {
  length: 318,
  identifier: LINES_IDENTIFIERS.ADDITIONAL_INFORMATION,
  fields: {
    lineIdentifier: {
      start: 0,
      length: 3,
      type: { slug: 'STRING', in: ['IMD'] },
      required: true,
      slug: 'TIPOREC',
    },
    title: {
      start: 3,
      length: 35,
      type: { slug: 'STRING' },
      required: false,
      slug: 'TITOLO',
    },
    language: {
      start: 38,
      length: 35,
      type: { slug: 'STRING' },
      required: false,
      slug: 'LINGUA',
    },
    author: {
      start: 73,
      length: 70,
      type: { slug: 'STRING' },
      required: false,
      slug: 'AUTORE',
    },
    artist: {
      start: 143,
      length: 35,
      type: { slug: 'STRING' },
      required: false,
      slug: 'ARTISTA',
    },
    publisher: {
      start: 178,
      length: 35,
      type: { slug: 'STRING' },
      required: false,
      slug: 'EDITORE',
    },
    mediaFormat: {
      start: 213,
      length: 35,
      type: { slug: 'STRING' },
      required: false,
      slug: 'FORTIPSUP',
    },
    label: {
      start: 248,
      length: 35,
      type: { slug: 'STRING' },
      required: false,
      slug: 'ETICHETTA',
    },
    genre: {
      start: 283,
      length: 35,
      type: { slug: 'STRING' },
      required: false,
      slug: 'GENERE',
    },
  },
};
