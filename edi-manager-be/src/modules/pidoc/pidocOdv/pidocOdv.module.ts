import { Module } from '@nestjs/common';
import { PidocOdvService } from './pidocOdv.service.js';
import { PidocOdvRepository } from './pidocOdv.repository.js';
import { PidocOdvMapper } from './pidocOdv.mapper.js';

@Module({
  providers: [PidocOdvService, PidocOdvRepository, PidocOdvMapper],
  exports: [PidocOdvService],
})
export class PidocOdvModule {}
