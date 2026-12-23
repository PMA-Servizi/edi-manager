import { Module } from '@nestjs/common';
import { ParsersService } from './parsers.service.js';
import { SharedParser } from './factory/SharedParser.js';
import { OrdersParser } from './factory/orders/OrdersParser.js';

@Module({
  providers: [ParsersService, SharedParser, OrdersParser],
  exports: [ParsersService],
})
export class ParsersModule {}
