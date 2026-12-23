import { Module } from '@nestjs/common';
import { RunnersService } from './runners.service.js';
import { FetchersModule } from '../fetchers/fetchers.module.js';
import { FilesModule } from '../files/files.module.js';
import { ParsersModule } from '../parsers/parsers.module.js';
import { LinesModule } from '../lines/lines.module.js';
import { WritersModule } from '../writers/writers.module.js';

@Module({
  imports: [
    FetchersModule,
    FilesModule,
    ParsersModule,
    LinesModule,
    WritersModule,
  ],
  providers: [RunnersService],
  exports: [RunnersService],
})
export class RunnersModule {}
