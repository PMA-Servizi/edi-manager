import { Injectable } from '@nestjs/common';
import { CreateFileBody, UpdateFileBody } from './files.types.js';
import { FilesRepository } from './files.repository.js';

@Injectable()
export class FilesService {
  constructor(private readonly filesRepository: FilesRepository) {}

  async createFile(body: CreateFileBody): Promise<string> {
    return await this.filesRepository.createFile(body);
  }

  async updateFile(
    fileId: string,
    body: UpdateFileBody,
  ): Promise<string | null> {
    return await this.filesRepository.updateFile(fileId, body);
  }
}
