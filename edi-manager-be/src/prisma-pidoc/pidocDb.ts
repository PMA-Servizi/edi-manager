import 'dotenv/config';
import postgres from '@prisma/orm-postgres/runtime';
import { contractFromJson } from '@prisma/orm-postgres/static';
import type { Contract } from './contract.d.js';
import contractJson from './contract.json' with { type: 'json' };

export const contract = contractFromJson<Contract>(contractJson);

export type PidocTx = Parameters<Parameters<typeof pidocDb.transaction>[0]>[0];

export const pidocDb = postgres({
  contract,
  url: `postgres://${process.env.PIDOC_DB_USERNAME}:${process.env.PIDOC_DB_PASSWORD}@${process.env.PIDOC_DB_HOST}:${process.env.PIDOC_DB_PORT}/${process.env.PIDOC_DB_DATABASE}`,
});
