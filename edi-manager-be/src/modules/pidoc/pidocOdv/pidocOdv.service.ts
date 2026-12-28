import { Injectable } from '@nestjs/common';
import { CreatePidocOdvBody } from './pidocOdv.types.js';
import { DbUtilsService } from '@/modules/dbUtils/dbUtils.service.js';
import { PidocOdvRepository } from './pidocOdv.repository.js';
import { PidocTx } from '@/prisma-pidoc/pidocDb.js';

@Injectable()
export class PidocOdvService {
  constructor(private readonly pidocOdvRespository: PidocOdvRepository) {}

  async createPidocOdv(body: CreatePidocOdvBody, tx?: PidocTx) {
    await this.pidocOdvRespository.createPidocOdv(body, tx);
  }
}
