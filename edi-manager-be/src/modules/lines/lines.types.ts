export type LineIdentifier = 'BGM' | 'RFF';

export interface LineConfig<T extends string> {
  length: number;
  identifier: LineIdentifier;
  fields: Record<T, LineFieldConfig>;
}

export type BaseLineData = Record<string, string | number | null>;

export type LineFieldType =
  | { slug: 'STRING'; in?: [string, ...string[]] }
  | { slug: 'NUMBER'; decimals: number };

export interface LineFieldConfig {
  start: number;
  length: number;
  required: boolean;
  type: LineFieldType;
}

export interface Line {
  id: string;
  createdAt: Date;
  content: string;
}

export interface CreateLinesBody {
  messageId: string;
  lines: string[];
}

export interface CreateLineBody {
  messageId: string;
  content: string;
}
