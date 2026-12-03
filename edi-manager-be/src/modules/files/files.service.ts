import { Injectable } from '@nestjs/common';
import {
  CreateFileBody,
  File,
  PartialFile,
  UpdateFileBody,
} from './files.types.js';
import { FilesRepository } from './files.repository.js';
import { EntityNotFoundError } from '@/shared/errors.js';

@Injectable()
export class FilesService {
  constructor(private readonly filesRepository: FilesRepository) {}

  async createFile(body: CreateFileBody): Promise<PartialFile> {
    return await this.filesRepository.createFile(body);
  }

  async updateFile(fileId: string, body: UpdateFileBody): Promise<File> {
    const updatedFile = await this.filesRepository.updateFile(fileId, body);
    if (!updatedFile)
      throw new EntityNotFoundError({
        resource: 'FILES',
        message: `Errore nell'aggiornamento del file con id ${fileId}`,
      });
    return updatedFile;
  }
}
