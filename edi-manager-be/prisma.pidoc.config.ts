import 'dotenv/config';
import { definePrismaConfig } from '@prisma/cli-engine';
import { defineConfig as ormConfig } from '@prisma/orm-postgres/config';

export default definePrismaConfig({
  orm: ormConfig({
    contract: './src/prisma-pidoc/contract.prisma',
    migrations: { dir: './src/prisma-pidoc/migrations' },
    db: {
      connection: `postgres://${process.env.PIDOC_DB_USERNAME}:${process.env.PIDOC_DB_PASSWORD}@${process.env.PIDOC_DB_HOST}:${process.env.PIDOC_DB_PORT}/${process.env.PIDOC_DB_DATABASE}`,
    },
  }),
});
