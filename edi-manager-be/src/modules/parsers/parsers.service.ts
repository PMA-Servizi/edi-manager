import { Injectable } from '@nestjs/common';
import { PartialFlow } from '../flows/flows.types.js';
import { PARSERS_CONFIG } from '@/config/parsers.config.js';
import type { Parser } from './factory/Parser.js';
import { LineDataMap } from '../lines/lines.types.js';

@Injectable()
export class ParsersService {
  getParser(flow: PartialFlow): Parser<LineDataMap> | null {
    const parserConfig = PARSERS_CONFIG[flow.ediRecordType];
    if (!parserConfig) return null;
    return new parserConfig.parserClass(
      parserConfig.recordConfig,
      parserConfig.possibleLines,
      parserConfig.ediRecordType,
    );
  }
}
