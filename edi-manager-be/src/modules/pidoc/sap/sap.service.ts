import { Injectable } from '@nestjs/common';
import { SapRepository } from './sap.repository.js';
import { SapBom, SapMateriali, SapMaterialiWithEan } from './sap.types.js';
import { PidocTx } from '@/prisma-pidoc/pidocDb.js';

@Injectable()
export class SapService {
  constructor(private readonly sapRepository: SapRepository) {}

  async glnIsUniqueInSapClienti(gln: string, tx?: PidocTx): Promise<boolean> {
    return (await this.sapRepository.getSapClientsByGln(gln, tx)).length === 1;
  }

  async searchForSapMaterialiWithEan(
    ean: string,
    tx?: PidocTx,
  ): Promise<SapMaterialiWithEan[]> {
    const formattedEan = ean.trim().toUpperCase();
    let materiali = await this.sapRepository.getSapMaterialiByEan(
      formattedEan,
      tx,
    );
    if (materiali.length === 0 && formattedEan.startsWith('0')) {
      materiali = await this.sapRepository.getSapMaterialiByEan(
        formattedEan.slice(1),
        tx,
      );
    }
    if (materiali.length === 0 && formattedEan.startsWith('00')) {
      materiali = await this.sapRepository.getSapMaterialiByEan(
        formattedEan.slice(2),
        tx,
      );
    }
    return materiali;
  }

  async searchSapBom(
    division: string,
    articleCode: string,
    tx?: PidocTx,
  ): Promise<SapBom[]> {
    return await this.sapRepository.searchSapBom(division, articleCode, tx);
  }

  async getSapMateriale(
    articleCode: string,
    tx?: PidocTx,
  ): Promise<SapMateriali | null> {
    return await this.sapRepository.getSapMateriale(articleCode, tx);
  }
}
