import { Module } from '@nestjs/common';
import { WritersService } from './writers.service.js';
import { OrdersWriter } from './factory/OrdersWriter.js';
import { PidocModule } from '../pidoc/pidoc.module.js';
import { DbUtilsModule } from '../dbUtils/dbUtils.module.js';
import { CompaniesModule } from '../companies/companies.module.js';
import { CustomersModule } from '../customers/customers.module.js';

@Module({
  providers: [WritersService, OrdersWriter],
  exports: [WritersService],
  imports: [PidocModule, DbUtilsModule, CompaniesModule, CustomersModule],
})
export class WritersModule {}
