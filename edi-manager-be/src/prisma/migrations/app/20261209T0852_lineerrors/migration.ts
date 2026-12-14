#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/4fa3f65929c0be90c6a761574d49633aa55b5019f8b95d75bf3703e3246c2821/contract.js';
import startContract from '../../snapshots/4fa3f65929c0be90c6a761574d49633aa55b5019f8b95d75bf3703e3246c2821/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/df13c45b2c7b01961d65a6c59e010be3752b12d16a0df6f11e322ee567d1c92e/contract.js';
import endContract from '../../snapshots/df13c45b2c7b01961d65a6c59e010be3752b12d16a0df6f11e322ee567d1c92e/contract.json' with { type: 'json' };
import {
  Migration,
  MigrationCLI,
  col,
  lit,
  sql,
} from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropCheckConstraint({
        schema: 'public',
        table: 'Files',
        constraint: 'Files_status_check_a42ceca9',
      }),
      this.dropCheckConstraint({
        schema: 'public',
        table: 'Messages',
        constraint: 'Messages_status_check_cdafa6fb',
      }),
      this.addColumn({
        schema: 'public',
        table: 'Lines',
        column: col('error_messages', 'text[]', {
          codecRef: { codecId: 'pg/text@1', many: true },
        }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'Lines',
        column: col('status', 'text', {
          notNull: true,
          default: lit('processing'),
          codecRef: { codecId: 'pg/text@1' },
        }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'Lines',
        column: col('updated_content', 'text', {
          codecRef: { codecId: 'pg/text@1' },
        }),
      }),
      this.addColumnWithTemporaryDefault({
        schema: 'public',
        table: 'Files',
        column: 'updated_at',
        type: 'timestamptz(3)',
        temporaryDefault: sql`'epoch'`,
      }),
      this.addColumnWithTemporaryDefault({
        schema: 'public',
        table: 'Lines',
        column: 'updated_at',
        type: 'timestamptz(3)',
        temporaryDefault: sql`'epoch'`,
      }),
      this.addColumnWithTemporaryDefault({
        schema: 'public',
        table: 'Messages',
        column: 'updated_at',
        type: 'timestamptz(3)',
        temporaryDefault: sql`'epoch'`,
      }),
      this.addCheckConstraint({
        schema: 'public',
        table: 'Files',
        constraint: 'Files_status_check_79d9d87b',
        expression: sql`"status" IN ('success', 'fail', 'processing', 'edited')`,
      }),
      this.addCheckConstraint({
        schema: 'public',
        table: 'Lines',
        constraint: 'Lines_error_messages_elem_not_null_ce4fbd40',
        expression: sql`array_position("error_messages", NULL) IS NULL`,
      }),
      this.addCheckConstraint({
        schema: 'public',
        table: 'Lines',
        constraint: 'Lines_status_check_58b43c85',
        expression: sql`"status" IN ('success', 'fail', 'skipped', 'processing', 'edited')`,
      }),
      this.addCheckConstraint({
        schema: 'public',
        table: 'Messages',
        constraint: 'Messages_status_check_58b43c85',
        expression: sql`"status" IN ('success', 'fail', 'skipped', 'processing', 'edited')`,
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
