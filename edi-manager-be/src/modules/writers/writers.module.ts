import { Module } from '@nestjs/common';
import { WritersService } from './writers.service.js';
import { OrdersWriter } from './factory/OrdersWriter.js';
import { PidocModule } from '../pidoc/pidoc.module.js';
import { DbUtilsModule } from '../dbUtils/dbUtils.module.js';

@Module({
  providers: [WritersService, OrdersWriter],
  exports: [WritersService],
  imports: [PidocModule, DbUtilsModule],
})
export class WritersModule {}
