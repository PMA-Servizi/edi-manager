import { pidocDb, PidocTx } from '@/prisma-pidoc/pidocDb.js';
import { Injectable } from '@nestjs/common';

@Injectable()
export class DbUtilsService {
  async runPidocTransaction<T>(fn: (tx: PidocTx) => Promise<T>): Promise<T> {
    return await pidocDb.transaction(async (tx) => await fn(tx));
  }
}
