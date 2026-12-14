#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/7eb857a702be80d41edcf8f1f3b529c0257650ce306bb74d9337b31e46758617/contract.js';
import endContract from '../../snapshots/7eb857a702be80d41edcf8f1f3b529c0257650ce306bb74d9337b31e46758617/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/df13c45b2c7b01961d65a6c59e010be3752b12d16a0df6f11e322ee567d1c92e/contract.js';
import startContract from '../../snapshots/df13c45b2c7b01961d65a6c59e010be3752b12d16a0df6f11e322ee567d1c92e/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropColumn({
        schema: 'public',
        table: 'Lines',
        column: 'updated_content',
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
