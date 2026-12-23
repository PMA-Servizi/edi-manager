import { Injectable } from '@nestjs/common';
import { PartialFlow } from '../flows/flows.types.js';
import { OrdersWriter } from './factory/OrdersWriter.js';
import { Writer } from './writers.types.js';
import { EdiRecordType } from '../lines/lines.types.js';

@Injectable()
export class WritersService {
  private readonly writers: Partial<Record<EdiRecordType, Writer>>;

  constructor(readonly ordersWriter: OrdersWriter) {
    this.writers = {
      ORDERS: ordersWriter,
    };
  }

  getWriter(flow: PartialFlow): Writer | null {
    return this.writers[flow.ediRecordType] ?? null;
  }
}
