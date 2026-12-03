import { RunsModule } from '@/modules/runs/runs.module.js';
import { RunsService } from '@/modules/runs/runs.service.js';
import { NestFactory } from '@nestjs/core';

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(RunsModule, {
    logger: ['error', 'warn', 'log'],
  });
  try {
    const service = app.get(RunsService);
    const count = await service.deleteAllRuns();
    console.log(`Deleted ${count} runs`);
  } catch (err) {
    console.error(err);
    process.exitCode = 1;
  } finally {
    await app.close();
    process.exit();
  }
}
await bootstrap();
