import { Module } from '@nestjs/common';
import { PidocOdvService } from './pidocOdv.service.js';
import { PidocOdvRepository } from './pidocOdv.repository.js';
import { PidocOdvMapper } from './pidocOdv.mapper.js';
import { DbUtilsModule } from '@/modules/dbUtils/dbUtils.module.js';

@Module({
  imports: [DbUtilsModule],
  providers: [PidocOdvService, PidocOdvRepository, PidocOdvMapper],
  exports: [PidocOdvService],
})
export class PidocOdvModule {}
