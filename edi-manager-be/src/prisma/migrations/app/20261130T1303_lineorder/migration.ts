#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/721c82f2d11d9f0fef14e47a101df0e8910deed9288b65ad1374a58f41ad6e45/contract.js';
import endContract from '../../snapshots/721c82f2d11d9f0fef14e47a101df0e8910deed9288b65ad1374a58f41ad6e45/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/bb45fe20c85bd09319d1188799639ea838cc5aebb72528f65b6422f53c349a69/contract.js';
import startContract from '../../snapshots/bb45fe20c85bd09319d1188799639ea838cc5aebb72528f65b6422f53c349a69/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addColumnWithTemporaryDefault({
        schema: 'public',
        table: 'Lines',
        column: 'position',
        type: 'int4',
        temporaryDefault: sql`0`,
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
