import { pidocDb, PidocTx } from '@/prisma-pidoc/pidocDb.js';
import { Injectable } from '@nestjs/common';
import { SapClienti, SapMateriali } from './sap.types.js';

@Injectable()
export class SapRepository {
  async getSapClientsByGln(gln: string, tx?: PidocTx): Promise<SapClienti[]> {
    const db = tx ?? pidocDb;
    return await db.orm.public.SapClienti.where({ cGln: gln }).all();
  }

  async getSapMaterialiByEan(
    ean: string,
    tx?: PidocTx,
  ): Promise<SapMateriali[]> {
    const db = tx ?? pidocDb;
    return await db.orm.public.SapMateriali.include('sapMaterialiEans')
      .where((mat) => mat.cPrdha2.neq('REFUR'))
      .where((mat) => mat.sapMaterialiEans.some({ ean_11: ean }))
      .all();
  }
}
