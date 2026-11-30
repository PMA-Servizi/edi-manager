import { LineIdentifier } from './lines.types.js';

export const END_OF_LINE_CHARACTER = '\r\n';

export const LINES_IDENTIFIERS: Record<string, LineIdentifier> = {
  BEGIN_MESSAGE: 'BGM',
  FACULTATIVE_RECORD_INFORMATION: 'RFF',
};
