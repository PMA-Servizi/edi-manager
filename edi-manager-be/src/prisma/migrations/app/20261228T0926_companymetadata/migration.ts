#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/45b063abf3ab633d2ac37a8649495d15b3654343de462aaf0abd81bf11cc94ac/contract';
import endContract from '../../snapshots/45b063abf3ab633d2ac37a8649495d15b3654343de462aaf0abd81bf11cc94ac/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/7eb857a702be80d41edcf8f1f3b529c0257650ce306bb74d9337b31e46758617/contract';
import startContract from '../../snapshots/7eb857a702be80d41edcf8f1f3b529c0257650ce306bb74d9337b31e46758617/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addColumnWithTemporaryDefault({
        schema: 'public',
        table: 'Companies',
        column: 'commercial_organization',
        type: 'character varying',
        temporaryDefault: sql`''`,
      }),
      this.addColumnWithTemporaryDefault({
        schema: 'public',
        table: 'Companies',
        column: 'commodity_sector',
        type: 'character varying',
        temporaryDefault: sql`''`,
      }),
      this.addColumnWithTemporaryDefault({
        schema: 'public',
        table: 'Companies',
        column: 'distribution_channel',
        type: 'character varying',
        temporaryDefault: sql`''`,
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
