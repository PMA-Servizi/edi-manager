import { Injectable } from '@nestjs/common';
import { CreateFileBody, File, UpdateFileBody } from './files.types.js';
import { db } from '@/prisma/db.js';

@Injectable()
export class FilesRepository {
  async createFile(body: CreateFileBody): Promise<File> {
    return await db.orm.public.Files.include('run')
      .include('messages', (mess) => mess.include('lines'))
      .create(body);
  }

  async updateFile(id: string, body: UpdateFileBody): Promise<File | null> {
    return await db.orm.public.Files.where({ id })
      .include('run')
      .include('messages', (mess) => mess.include('lines'))
      .update(body);
  }
}
