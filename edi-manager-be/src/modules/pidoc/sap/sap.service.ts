import { Injectable } from '@nestjs/common';
import { SapRepository } from './sap.repository.js';
import { SapMateriali } from './sap.types.js';

@Injectable()
export class SapService {
  constructor(private readonly sapRepository: SapRepository) {}

  async glnIsUniqueInSapClienti(gln: string): Promise<boolean> {
    return (await this.sapRepository.getSapClientsByGln(gln)).length === 1;
  }

  async searchForSapMaterialiWithEan(ean: string): Promise<SapMateriali[]> {
    const formattedEan = ean.trim().toUpperCase();
    let materiali = await this.sapRepository.getSapMaterialiByEan(formattedEan);
    if (materiali.length === 0 && formattedEan.startsWith('0')) {
      materiali = await this.sapRepository.getSapMaterialiByEan(
        formattedEan.slice(1),
      );
    }
    if (materiali.length === 0 && formattedEan.startsWith('00')) {
      materiali = await this.sapRepository.getSapMaterialiByEan(
        formattedEan.slice(2),
      );
    }
    return materiali;
  }
}
