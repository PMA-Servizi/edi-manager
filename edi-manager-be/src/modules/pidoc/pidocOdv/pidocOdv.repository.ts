import { Injectable } from '@nestjs/common';
import { CreatePidocOdvBody } from './pidocOdv.types.js';
import { pidocDb, PidocTx } from '@/prisma-pidoc/pidocDb.js';
import { PidocOdvMapper } from './pidocOdv.mapper.js';

@Injectable()
export class PidocOdvRepository {
  constructor(private readonly pidocOdvMapper: PidocOdvMapper) {}

  async createPidocOdv(body: CreatePidocOdvBody, tx?: PidocTx) {
    const db = tx ?? pidocDb;
    await db.orm.public.PiOdv.create(this.pidocOdvMapper.toDbBody(body));
  }
}
