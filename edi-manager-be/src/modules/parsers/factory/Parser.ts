import { PartialMessage } from '@/modules/messages/messages.types.js';
import {
  EdiRecordType,
  IParser,
  MessageData,
  TextMessage,
} from '../parsers.types.js';
import {
  END_OF_LINE_CHARACTER,
  LINES_IDENTIFIERS,
} from '@/modules/lines/lines.constants.js';
import { LineParsingError, MessageParsingError } from '@/shared/errors.js';
import {
  BaseLineDataValue,
  CompleteLineData,
  Line,
  LineConfig,
  LineDataMap,
  LineFieldConfig,
  LineIdentifier,
} from '@/modules/lines/lines.types.js';
import {
  generateLineFieldSchema,
  generateLineSchema,
} from '../parsers.utils.js';
import { convertToDate, convertToMinutes } from '@/utils/dates.utils.js';

export abstract class Parser<
  TMap extends LineDataMap,
> implements IParser<TMap> {
  constructor(
    readonly recordConfig: {
      [K in keyof TMap & LineIdentifier]: LineConfig<
        Extract<keyof TMap[K], string>
      >;
    }[keyof TMap & LineIdentifier][],
    readonly possibleLines: string[],
    readonly ediRecordType: EdiRecordType,
  ) {}

  getMessages(fileId: string, content: string): TextMessage[] {
    const lines = content
      .split(END_OF_LINE_CHARACTER)
      .filter((line) => !!line.trim());
    const messages: TextMessage[] = [];
    let messageLines = [];
    for (const line of lines) {
      if (line.startsWith(LINES_IDENTIFIERS.BEGIN_MESSAGE)) {
        if (messageLines.length) {
          messages.push({
            lines: messageLines,
            fileId: fileId,
          });
          messageLines = [];
        }
        messageLines.push(line);
      } else if (messageLines.length) messageLines.push(line);
    }

    messages.push({
      lines: messageLines,
      fileId: fileId,
    });
    return messages;
  }

  parseLine<K extends keyof TMap & LineIdentifier>(
    line: string,
    config: LineConfig<Extract<keyof TMap[K], string>>,
    identifier: LineIdentifier,
  ): TMap[K] {
    const configEntries = Object.entries<LineFieldConfig>(config.fields);

    return Object.fromEntries<BaseLineDataValue>(
      configEntries.map((entry) => {
        const [fieldName, fieldConfig] = entry;

        let segment: string = line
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
                throw new LineParsingError(
                  `Impossibile convertire in valore numerico il dato ${segment}`,
                );
              break;
            case 'DATE':
              try {
                data = convertToDate(segment);
              } catch {
                throw new LineParsingError(
                  `Impossibile convertire in data il dato ${segment}`,
                );
              }
              break;
            case 'TIME':
              try {
                data = convertToMinutes(segment);
              } catch {
                throw new LineParsingError(
                  `Impossibile convertire in orario il dato ${segment}`,
                );
              }
              break;
          }
        }

        const dataSchema = generateLineFieldSchema(
          fieldName,
          fieldConfig,
          data,
          identifier,
        );
        const dataParse = dataSchema.safeParse(data);
        if (!dataParse.success) {
          throw new LineParsingError(dataParse.error.issues[0].message);
        }

        return [fieldName, data];
      }),
    );
  }

  parseLines(lines: Line[]): CompleteLineData<TMap>[] {
    const lineData: CompleteLineData<TMap>[] = [];
    const errors: LineParsingError[] = [];
    for (const line of lines) {
      try {
        const identifier = line.content.slice(0, 3) as LineIdentifier;
        const config = this.recordConfig.find(
          (conf) => conf.identifier === identifier,
        );
        if (!Object.values(LINES_IDENTIFIERS).includes(identifier))
          throw new LineParsingError(
            `Identificatore di linea ${identifier} non riconosciuto`,
          );
        if (!this.possibleLines.includes(identifier))
          throw new LineParsingError(
            `Identificatore di linea ${identifier} non valido per un record ${this.ediRecordType}`,
          );
        if (!config)
          throw new LineParsingError(
            `Identificatore di linea ${identifier} non implementato per il record ${this.ediRecordType}`,
          );

        const lineSchema = generateLineSchema(config, line.content);
        const lineParse = lineSchema.safeParse(line.content);
        if (!lineParse.success)
          throw new LineParsingError(lineParse.error.issues[0].message);

        lineData.push({
          identifier,
          data: this.parseLine(line.content, config, identifier),
          position: line.position,
        } as CompleteLineData<TMap>);
      } catch (err) {
        if (err instanceof LineParsingError) errors.push(err);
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

  abstract parseMessage(message: PartialMessage): Promise<MessageData>;
}
