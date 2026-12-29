import { TextLineConfig } from '../parsers/parsers.types.js';

export type LineIdentifier =
  | 'BGM'
  | 'RFF'
  | 'RFC'
  | 'NAS'
  | 'CTA'
  | 'NAB'
  | 'NAD'
  | 'NAI'
  | 'NAC'
  | 'NAM'
  | 'DTM'
  | 'FTX'
  | 'PAT'
  | 'TOD'
  | 'LIN'
  | 'MEA'
  | 'PAC'
  | 'DTR'
  | 'ALD'
  | 'FTL'
  | 'LOC'
  | 'DTL'
  | 'MOA'
  | 'CNT'
  | 'DIS'
  | 'LIA'
  | 'LIS'
  | 'IMD';

export type EdiRecordType =
  | 'ANPROD'
  | 'DESADV'
  | 'ORDERS'
  | 'ORDRSP'
  | 'PACLIS'
  | 'SELLIN'
  | 'INVSUP'
  | 'ORDLIS'
  | 'REMADV'
  | 'INVRPT'
  | 'SLSRPT'
  | 'PRICAT'
  | 'NOTACC'
  | 'NOTADD'
  | 'ORDPRP';

export type LineStatus =
  'success' | 'fail' | 'skipped' | 'processing' | 'edited';

export interface Line {
  id: string;
  createdAt: Date;
  content: string;
  status: LineStatus;
  position: number;
  errorMessages: readonly string[] | null;
}

export interface CompleteLine<T extends string> {
  id: string;
  createdAt: Date;
  content: string;
  status: LineStatus;
  position: number;
  errorMessages: readonly string[] | null;
  config: TextLineConfig<T>;
}

export interface CreateLinesBody {
  messageId: string;
  lines: string[];
}

export interface CreateLineBody {
  messageId: string;
  content: string;
  position: number;
}

export interface UpdateLineBody {
  status?: LineStatus;
  content?: string;
  errorMessages?: string[] | null;
}
