import { Injectable } from '@nestjs/common';
import { PartialFlow } from '../flows/flows.types.js';
import { ParsedMessageDataMap, Parser, TextMessage } from './parsers.types.js';
import { OrdersParser } from './factory/orders/OrdersParser.js';
import {
  END_OF_LINE_CHARACTER,
  LINES_IDENTIFIERS,
} from '../lines/lines.constants.js';

@Injectable()
export class ParsersService {
  private readonly parsers: { [T in keyof ParsedMessageDataMap]: Parser };

  constructor(readonly ordersParser: OrdersParser) {
    this.parsers = {
      ORDERS: ordersParser,
    };
  }

  getParser(flow: PartialFlow): Parser | null {
    return this.parsers[flow.ediRecordType] ?? null;
  }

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
}
