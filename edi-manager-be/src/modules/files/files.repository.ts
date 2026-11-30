import { Injectable } from '@nestjs/common';
import { CreateFileBody, UpdateFileBody } from './files.types.js';
import { db } from '@/prisma/db.js';

@Injectable()
export class FilesRepository {
  async createFile(body: CreateFileBody): Promise<string> {
    const newFile = await db.orm.public.Files.create(body);
    return newFile.id;
  }

  async updateFile(id: string, body: UpdateFileBody): Promise<string | null> {
    const updatedFile = await db.orm.public.Files.where({ id }).update(body);
    return updatedFile?.id ?? null;
  }
}
