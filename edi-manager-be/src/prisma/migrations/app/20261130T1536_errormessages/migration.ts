#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/61e53d4f78d91799bb3d5a6c48ab3061a30e785f015edd4ed356f76391eef9be/contract.js';
import endContract from '../../snapshots/61e53d4f78d91799bb3d5a6c48ab3061a30e785f015edd4ed356f76391eef9be/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/721c82f2d11d9f0fef14e47a101df0e8910deed9288b65ad1374a58f41ad6e45/contract.js';
import startContract from '../../snapshots/721c82f2d11d9f0fef14e47a101df0e8910deed9288b65ad1374a58f41ad6e45/contract.json' with { type: 'json' };
import {
  Migration,
  MigrationCLI,
  col,
  sql,
} from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropColumn({
        schema: 'public',
        table: 'Files',
        column: 'error_message',
      }),
      this.dropColumn({
        schema: 'public',
        table: 'Runs',
        column: 'error_message',
      }),
      this.addColumn({
        schema: 'public',
        table: 'Files',
        column: col('error_messages', 'text[]', {
          codecRef: { codecId: 'pg/text@1', many: true },
        }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'Messages',
        column: col('error_messages', 'text[]', {
          codecRef: { codecId: 'pg/text@1', many: true },
        }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'Runs',
        column: col('error_messages', 'text[]', {
          codecRef: { codecId: 'pg/text@1', many: true },
        }),
      }),
      this.addCheckConstraint({
        schema: 'public',
        table: 'Files',
        constraint: 'Files_error_messages_elem_not_null_ce4fbd40',
        expression: sql`array_position("error_messages", NULL) IS NULL`,
      }),
      this.addCheckConstraint({
        schema: 'public',
        table: 'Messages',
        constraint: 'Messages_error_messages_elem_not_null_ce4fbd40',
        expression: sql`array_position("error_messages", NULL) IS NULL`,
      }),
      this.addCheckConstraint({
        schema: 'public',
        table: 'Runs',
        constraint: 'Runs_error_messages_elem_not_null_ce4fbd40',
        expression: sql`array_position("error_messages", NULL) IS NULL`,
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
