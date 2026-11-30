import { Message } from '@/modules/messages/messages.types.js';
import { IParser, OrdersMessageData } from '../../parsers.types.js';
import { Parser } from '../Parser.js';
import { OrdersLineData } from './orders.types.js';

export class OrdersParser
  extends Parser<OrdersLineData>
  implements IParser<OrdersLineData>
{
  async parseMessage(message: Message): Promise<OrdersMessageData> {
    const linesData = this.parseLines(message.lines);
    return {};
  }
}
