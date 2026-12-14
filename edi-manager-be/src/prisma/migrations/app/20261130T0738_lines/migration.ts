#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/bb45fe20c85bd09319d1188799639ea838cc5aebb72528f65b6422f53c349a69/contract.js';
import endContract from '../../snapshots/bb45fe20c85bd09319d1188799639ea838cc5aebb72528f65b6422f53c349a69/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/c2382e47fa8d7fcec1cdfc1a5caf08ece3c9fdd000523eef718aa2405abda56e/contract.js';
import startContract from '../../snapshots/c2382e47fa8d7fcec1cdfc1a5caf08ece3c9fdd000523eef718aa2405abda56e/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropCheckConstraint({
        schema: 'public',
        table: 'Lines',
        constraint: 'Lines_status_check_b21afeff',
      }),
      this.dropColumn({ schema: 'public', table: 'Lines', column: 'status' }),
      this.addColumnWithTemporaryDefault({
        schema: 'public',
        table: 'Lines',
        column: 'content',
        type: 'text',
        temporaryDefault: sql`''`,
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
