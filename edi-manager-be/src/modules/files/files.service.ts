import { Injectable } from '@nestjs/common';
import {
  CreateFileBody,
  File,
  PartialFile,
  UpdateFileBody,
} from './files.types.js';
import { FilesRepository } from './files.repository.js';
import {
  EntityNotFoundError,
  FileParsingError,
  RunExecutionError,
} from '@/shared/errors.js';
import { TextFile } from '../fetchers/fetchers.types.js';
import { MessagesService } from '../messages/messages.service.js';
import { Parser } from '../parsers/factory/Parser.js';
import { LineDataMap } from '../lines/lines.types.js';

@Injectable()
export class FilesService {
  constructor(
    private readonly filesRepository: FilesRepository,
    private readonly messagesService: MessagesService,
  ) {}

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

  async elaborateFile<TMap extends LineDataMap>({
    file,
    runId,
    parser,
  }: {
    file: TextFile;
    runId: string;
    parser: Parser<TMap>;
  }) {
    const newFile = await this.createFile({
      filename: file.filename,
      source: file.source,
      runId,
    });
    const textMessages = parser.getMessages(newFile.id, file.content);

    const fileErrors: FileParsingError[] = [];
    for (const textMessage of textMessages) {
      try {
        await this.messagesService.elaborateMessage({
          textMessage,
          file: newFile,
          parser,
        });
      } catch (err) {
        if (err instanceof FileParsingError) {
          fileErrors.push(err);
        } else throw err;
      }
    }

    if (fileErrors.length) {
      await this.updateFile(newFile.id, {
        errorMessages: fileErrors.map((error) => error.message),
        status: 'fail',
      });
      throw new RunExecutionError(`Errore nel file con id ${newFile.id}`);
    }
    await this.updateFile(newFile.id, {
      status: 'success',
    });
  }
}
