import { Injectable } from '@nestjs/common';
import {
  CreatePidocOdvBody,
  CreatePidocOdvPartnerBody,
  CreatePidocOdvRowBody,
  CreatePidocOdvRowScaddBody,
  CreatePidocOdvRowTestiBody,
  CreatePidocOdvTestiBody,
  PiOdv,
  PiOdvPartner,
  PiOdvRow,
  PiOdvRowScadd,
  PiOdvRowTesti,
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

  async createPidocOdvPartner(
    body: CreatePidocOdvPartnerBody,
    tx?: PidocTx,
  ): Promise<PiOdvPartner> {
    return await this.pidocOdvRespository.createPidocOdvPartner(body, tx);
  }

  async createPidocOdvRow(
    body: CreatePidocOdvRowBody,
    tx?: PidocTx,
  ): Promise<PiOdvRow> {
    return await this.pidocOdvRespository.createPidocOdvRow(body, tx);
  }

  async createPidocOdvRowScadd(
    body: CreatePidocOdvRowScaddBody,
    tx?: PidocTx,
  ): Promise<PiOdvRowScadd> {
    return await this.pidocOdvRespository.createPidocOdvRowScadd(body, tx);
  }

  async createPidocOdvRowTesti(
    body: CreatePidocOdvRowTestiBody,
    tx?: PidocTx,
  ): Promise<PiOdvRowTesti> {
    return await this.pidocOdvRespository.createPidocOdvRowTesti(body, tx);
  }
}
