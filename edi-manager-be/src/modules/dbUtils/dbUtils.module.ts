import { Module } from '@nestjs/common';
import { DbUtilsService } from './dbUtils.service.js';

@Module({
  exports: [DbUtilsService],
  providers: [DbUtilsService],
})
export class DbUtilsModule {}
