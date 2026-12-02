import { Injectable } from '@nestjs/common';
import { CreateFileBody, File, UpdateFileBody } from './files.types.js';
import { FilesRepository } from './files.repository.js';

@Injectable()
export class FilesService {
  constructor(private readonly filesRepository: FilesRepository) {}

  async createFile(body: CreateFileBody): Promise<File> {
    return await this.filesRepository.createFile(body);
  }

  async updateFile(fileId: string, body: UpdateFileBody): Promise<File | null> {
    return await this.filesRepository.updateFile(fileId, body);
  }
}
