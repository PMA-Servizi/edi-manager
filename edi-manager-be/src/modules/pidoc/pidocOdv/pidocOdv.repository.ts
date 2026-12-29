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
import { pidocDb, PidocTx } from '@/prisma-pidoc/pidocDb.js';
import { PidocOdvMapper } from './pidocOdv.mapper.js';

@Injectable()
export class PidocOdvRepository {
  constructor(private readonly pidocOdvMapper: PidocOdvMapper) {}

  async createPidocOdv(body: CreatePidocOdvBody, tx?: PidocTx): Promise<PiOdv> {
    const db = tx ?? pidocDb;
    return await db.orm.public.PiOdv.create(
      this.pidocOdvMapper.odvToDbBody(body),
    );
  }

  async createPidocOdvTesti(
    body: CreatePidocOdvTestiBody,
    tx?: PidocTx,
  ): Promise<PiOdvTesti> {
    const db = tx ?? pidocDb;
    return await db.orm.public.PiOdvTesti.create(
      this.pidocOdvMapper.odvTestiToDbBody(body),
    );
  }

  async createPidocOdvPartner(
    body: CreatePidocOdvPartnerBody,
    tx?: PidocTx,
  ): Promise<PiOdvPartner> {
    const db = tx ?? pidocDb;
    return await db.orm.public.PiOdvPartner.create(
      this.pidocOdvMapper.odvPartnerToDbBody(body),
    );
  }

  async createPidocOdvRow(
    body: CreatePidocOdvRowBody,
    tx?: PidocTx,
  ): Promise<PiOdvRow> {
    const db = tx ?? pidocDb;
    return await db.orm.public.PiOdvRow.create(
      this.pidocOdvMapper.odvRowToDbBody(body),
    );
  }

  async createPidocOdvRowScadd(
    body: CreatePidocOdvRowScaddBody,
    tx?: PidocTx,
  ): Promise<PiOdvRowScadd> {
    const db = tx ?? pidocDb;
    return await db.orm.public.PiOdvRowScadd.create(
      this.pidocOdvMapper.odvRowScaddToDbBody(body),
    );
  }

  async createPidocOdvRowTesti(
    body: CreatePidocOdvRowTestiBody,
    tx?: PidocTx,
  ): Promise<PiOdvRowTesti> {
    const db = tx ?? pidocDb;
    return await db.orm.public.PiOdvRowTesti.create(
      this.pidocOdvMapper.odvRowTestiToDbBody(body),
    );
  }
}
