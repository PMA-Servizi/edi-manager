import { Module } from '@nestjs/common';
import { PidocOdvModule } from './pidocOdv/pidocOdv.module.js';

@Module({
  imports: [PidocOdvModule],
})
export class PidocModule {}
