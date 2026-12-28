import { Module } from '@nestjs/common';
import { PidocOdvModule } from './pidocOdv/pidocOdv.module.js';
import { SapModule } from './sap/sap.module.js';

@Module({
  imports: [PidocOdvModule, SapModule],
  exports: [PidocOdvModule, SapModule],
})
export class PidocModule {}
