#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/4fa3f65929c0be90c6a761574d49633aa55b5019f8b95d75bf3703e3246c2821/contract.js';
import endContract from '../../snapshots/4fa3f65929c0be90c6a761574d49633aa55b5019f8b95d75bf3703e3246c2821/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/eb34ee79ca66f2dea3adc612a42209e4fda028bc7c2ac4abda7965787053bb59/contract.js';
import startContract from '../../snapshots/eb34ee79ca66f2dea3adc612a42209e4fda028bc7c2ac4abda7965787053bb59/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropConstraint({
        schema: 'public',
        table: 'Flows',
        constraint: 'Flows_last_run_id_fkey',
        kind: 'foreignKey',
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Flows',
        foreignKey: {
          name: 'Flows_last_run_id_fkey',
          columns: ['last_run_id'],
          references: { schema: 'public', table: 'Runs', columns: ['id'] },
          onDelete: 'setNull',
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
