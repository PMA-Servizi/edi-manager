import { Module } from '@nestjs/common';
import { SapService } from './sap.service.js';
import { SapRepository } from './sap.repository.js';

@Module({
  providers: [SapService, SapRepository],
  exports: [SapService],
})
export class SapModule {}
