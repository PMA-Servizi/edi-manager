import { Injectable } from '@nestjs/common';
import {
  CreateFileBody,
  File,
  PartialFile,
  UpdateFileBody,
} from './files.types.js';
import { db } from '@/prisma/db.js';

@Injectable()
export class FilesRepository {
  async createFile(body: CreateFileBody): Promise<PartialFile> {
    return await db.orm.public.Files.select(
      'id',
      'createdAt',
      'filename',
      'status',
      'source',
      'errorMessages',
    )
      .include('messages', (message) => message.include('lines'))
      .create(body);
  }

  async updateFile(id: string, body: UpdateFileBody): Promise<File | null> {
    const file = await db.orm.public.Files.select(
      'id',
      'createdAt',
      'filename',
      'status',
      'source',
      'errorMessages',
    )
      .where({ id })
      .include('run', (run) =>
        run.select('id', 'createdAt', 'updatedAt', 'status'),
      )
      .include('messages', (mess) => mess.include('lines'))
      .update(body);

    if (!file) return null;
    const { run, ...rest } = file;
    if (!run) return null;
    return { run, ...rest };
  }
}
