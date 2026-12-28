import { Injectable } from '@nestjs/common';
import {
  CreatePidocOdvBody,
  CreatePidocOdvTestiBody,
  PiOdv,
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
}
