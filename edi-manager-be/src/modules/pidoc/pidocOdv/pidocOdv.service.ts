import { Injectable } from '@nestjs/common';
import { CreatePidocOdvBody } from './pidocOdv.types.js';
import { DbUtilsService } from '@/modules/dbUtils/dbUtils.service.js';
import { PidocOdvRepository } from './pidocOdv.repository.js';

@Injectable()
export class PidocOdvService {
  constructor(
    private readonly dbUtils: DbUtilsService,
    private readonly pidocOdvRespository: PidocOdvRepository,
  ) {}

  async createPidocOdv(body: CreatePidocOdvBody) {
    await this.dbUtils.runPidocTransaction(async (tx) => {
      await this.pidocOdvRespository.createPidocOdv(body, tx);
    });
  }
}
