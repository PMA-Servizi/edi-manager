import { Line, LineIdentifier } from '@/modules/lines/lines.types.js';
import { LineParsingError, MessageParsingError } from '@/shared/errors.js';
import { Injectable } from '@nestjs/common';
import {
  generateLineFieldSchema,
  generateLineSchema,
} from '../parsers.utils.js';
import { LINES_IDENTIFIERS } from '@/modules/lines/lines.constants.js';
import { convertToDate, convertToMinutes } from '@/utils/dates.utils.js';
import type {
  BaseLineDataValue,
  CompleteParsedLineData,
  ParsedLineDataMap,
  TextLineFieldConfig,
} from '../parsers.types.js';
import { PARSERS_CONFIG } from '../parsers.config.js';

@Injectable()
export class SharedParser {
  parseLine<T extends keyof ParsedLineDataMap>(
    line: Line,
    ediRecordType: T,
  ): CompleteParsedLineData<T> {
    const identifier = line.content.slice(0, 3) as LineIdentifier;
    const configs = PARSERS_CONFIG[ediRecordType];
    if (!configs)
      throw new LineParsingError(
        `Impossibile parsare riga: non trovata configurazione per ${ediRecordType}`,
        line.id,
      );
    const config = configs.recordConfig.find(
      (conf) => conf.identifier === identifier,
    );
    if (!Object.values(LINES_IDENTIFIERS).includes(identifier))
      throw new LineParsingError(
        `Identificatore di linea ${identifier} non riconosciuto`,
        line.id,
      );
    if (!configs.possibleLines.includes(identifier))
      throw new LineParsingError(
        `Identificatore di linea ${identifier} non valido per un record ${ediRecordType}`,
        line.id,
      );
    if (!config)
      throw new LineParsingError(
        `Identificatore di linea ${identifier} non implementato per il record ${ediRecordType}`,
        line.id,
      );

    const parsingErrors: LineParsingError[] = [];

    const lineSchema = generateLineSchema(config, line);
    const lineParse = lineSchema.safeParse(line.content);
    if (!lineParse.success)
      parsingErrors.push(
        new LineParsingError(
          'Errore nel parsing della riga',
          line.id,
          lineParse.error.issues.map(
            (issue) => new LineParsingError(issue.message, line.id),
          ),
        ),
      );

    const configEntries = Object.entries<TextLineFieldConfig>(config.fields);
    const messageData = Object.fromEntries<BaseLineDataValue>(
      configEntries.map((entry) => {
        const [fieldName, fieldConfig] = entry;

        let segment: string = line.content
          .slice(fieldConfig.start, fieldConfig.start + fieldConfig.length)
          .trim();
        let data: BaseLineDataValue = null;

        if (segment) {
          switch (fieldConfig.type.slug) {
            case 'STRING':
              data = segment;
              break;
            case 'NUMBER':
              data = Number.parseInt(segment) / 10 ** fieldConfig.type.decimals;
              if (Number.isNaN(data))
                parsingErrors.push(
                  new LineParsingError(
                    `Impossibile convertire in valore numerico il dato ${segment}`,
                    line.id,
                  ),
                );
              break;
            case 'DATE':
              try {
                data = convertToDate(segment);
              } catch {
                parsingErrors.push(
                  new LineParsingError(
                    `Impossibile convertire in data il dato ${segment}`,
                    line.id,
                  ),
                );
              }
              break;
            case 'TIME':
              try {
                data = convertToMinutes(segment);
              } catch {
                parsingErrors.push(
                  new LineParsingError(
                    `Impossibile convertire in orario il dato ${segment}`,
                    line.id,
                  ),
                );
              }
              break;
          }
        }

        const dataSchema = generateLineFieldSchema(
          fieldConfig,
          data,
          identifier,
          line,
        );
        const dataParse = dataSchema.safeParse(data);
        if (!dataParse.success) {
          dataParse.error.issues.forEach((issue) => {
            parsingErrors.push(new LineParsingError(issue.message, line.id));
          });
        }

        return [fieldName, data];
      }),
    );

    if (parsingErrors.length > 0) {
      throw new LineParsingError(
        'Impossibile convertire i segmenti della linea',
        line.id,
        parsingErrors,
      );
    }

    return {
      identifier,
      data: messageData,
      position: line.position,
    } as CompleteParsedLineData<T>;
  }

  parseLines<T extends keyof ParsedLineDataMap>(
    lines: Line[],
    ediRecordType: T,
  ): CompleteParsedLineData<T>[] {
    const lineData: CompleteParsedLineData<T>[] = [];
    const errors: LineParsingError[] = [];
    for (const line of lines) {
      try {
        lineData.push(this.parseLine(line, ediRecordType));
      } catch (err) {
        if (err instanceof LineParsingError)
          if (err.errors) {
            err.errors.forEach((error) => errors.push(error));
          } else errors.push(err);
        else throw err;
      }
    }
    if (errors.length)
      throw new MessageParsingError(
        `Impossibile parsare il messaggio: \n${errors.map((error) => error.message).join('\n')}`,
        errors,
      );
    return lineData;
  }
}
