import { Injectable } from '@nestjs/common';
import {
  CreatePidocOdvBody,
  CreatePidocOdvTestiBody,
  PiOdv,
  PiOdvTesti,
} from './pidocOdv.types.js';
import { PidocOdvRepository } from './pidocOdv.repository.js';
import { PidocTx } from '@/prisma-pidoc/pidocDb.js';

@Injectable()
export class PidocOdvService {
  constructor(private readonly pidocOdvRespository: PidocOdvRepository) {}

  async createPidocOdv(body: CreatePidocOdvBody, tx?: PidocTx): Promise<PiOdv> {
    return await this.pidocOdvRespository.createPidocOdv(body, tx);
  }

  async createPidocOdvTesti(
    body: CreatePidocOdvTestiBody,
    tx?: PidocTx,
  ): Promise<PiOdvTesti> {
    return await this.pidocOdvRespository.createPidocOdvTesti(body, tx);
  }
}
