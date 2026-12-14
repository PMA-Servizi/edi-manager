#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/61e53d4f78d91799bb3d5a6c48ab3061a30e785f015edd4ed356f76391eef9be/contract.js';
import startContract from '../../snapshots/61e53d4f78d91799bb3d5a6c48ab3061a30e785f015edd4ed356f76391eef9be/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/eb34ee79ca66f2dea3adc612a42209e4fda028bc7c2ac4abda7965787053bb59/contract.js';
import endContract from '../../snapshots/eb34ee79ca66f2dea3adc612a42209e4fda028bc7c2ac4abda7965787053bb59/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropConstraint({
        schema: 'public',
        table: 'Files',
        constraint: 'Files_run_id_fkey',
        kind: 'foreignKey',
      }),
      this.dropConstraint({
        schema: 'public',
        table: 'FlowCustomers',
        constraint: 'FlowCustomers_customer_id_fkey',
        kind: 'foreignKey',
      }),
      this.dropConstraint({
        schema: 'public',
        table: 'FlowCustomers',
        constraint: 'FlowCustomers_flowId_fkey',
        kind: 'foreignKey',
      }),
      this.dropConstraint({
        schema: 'public',
        table: 'Lines',
        constraint: 'Lines_message_id_fkey',
        kind: 'foreignKey',
      }),
      this.dropConstraint({
        schema: 'public',
        table: 'Messages',
        constraint: 'Messages_file_id_fkey',
        kind: 'foreignKey',
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Files',
        foreignKey: {
          name: 'Files_run_id_fkey',
          columns: ['run_id'],
          references: { schema: 'public', table: 'Runs', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'FlowCustomers',
        foreignKey: {
          name: 'FlowCustomers_customer_id_fkey',
          columns: ['customer_id'],
          references: { schema: 'public', table: 'Customers', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'FlowCustomers',
        foreignKey: {
          name: 'FlowCustomers_flowId_fkey',
          columns: ['flowId'],
          references: { schema: 'public', table: 'Flows', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Lines',
        foreignKey: {
          name: 'Lines_message_id_fkey',
          columns: ['message_id'],
          references: { schema: 'public', table: 'Messages', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Messages',
        foreignKey: {
          name: 'Messages_file_id_fkey',
          columns: ['file_id'],
          references: { schema: 'public', table: 'Files', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
