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
  | 'CNT';

export interface LineConfig<T extends string> {
  length: number;
  identifier: LineIdentifier;
  fields: Record<T, LineFieldConfig>;
}

export type BaseLineDataValue = string | number | null | Date;
export type BaseLineData = Record<string, BaseLineDataValue>;
export type LineDataMap = Partial<Record<LineIdentifier, BaseLineData>>;
export type CompleteLineData<TMap extends LineDataMap> = {
  [K in keyof TMap & LineIdentifier]: {
    identifier: K;
    data: TMap[K];
    position: number;
  };
}[keyof TMap & LineIdentifier];

export type LineFieldType =
  | { slug: 'STRING'; in?: [string, ...string[]] }
  | { slug: 'NUMBER'; decimals: number }
  | { slug: 'DATE' }
  | { slug: 'TIME' };

export interface LineFieldConfig {
  start: number;
  length: number;
  required: boolean;
  type: LineFieldType;
  slug: string;
}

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
  config: LineConfig<T>;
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
