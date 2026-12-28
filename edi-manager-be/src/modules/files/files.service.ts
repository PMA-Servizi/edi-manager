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
  RunRetryError,
} from '@/shared/errors.js';
import { TextFile } from '../fetchers/fetchers.types.js';
import { MessagesService } from '../messages/messages.service.js';
import { Parser } from '../parsers/parsers.types.js';
import { ParsersService } from '../parsers/parsers.service.js';
import { Writer } from '../writers/writers.types.js';
import { Run } from '../runs/runs.types.js';
import { Flow } from '../flows/flows.types.js';

@Injectable()
export class FilesService {
  constructor(
    private readonly filesRepository: FilesRepository,
    private readonly messagesService: MessagesService,
    private readonly parsersService: ParsersService,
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

  async elaborateFile({
    file,
    runId,
    parser,
    writer,
    flow,
  }: {
    file: TextFile;
    runId: string;
    parser: Parser;
    writer: Writer;
    flow: Flow;
  }) {
    const newFile = await this.createFile({
      filename: file.filename,
      source: file.source,
      runId,
    });
    const textMessages = this.parsersService.getMessages(
      newFile.id,
      file.content,
    );

    const fileErrors: FileParsingError[] = [];
    for (const textMessage of textMessages) {
      try {
        await this.messagesService.elaborateTextMessage({
          textMessage,
          file: newFile,
          parser,
          writer,
          flow,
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
      errorMessages: null,
    });
  }

  async retryFile({
    file,
    parser,
    writer,
    flow,
  }: {
    file: PartialFile;
    parser: Parser;
    writer: Writer;
    flow: Flow;
  }) {
    try {
      await this.updateFile(file.id, {
        status: 'processing',
      });
    } catch {
      throw new RunRetryError(`Errore nell'aggiornamento del file ${file.id}`);
    }
    const messageToElaborate = file.messages.filter(
      (message) => message.status === 'edited' || message.status === 'fail',
    );

    const fileErrors: FileParsingError[] = [];
    for (const message of messageToElaborate) {
      try {
        await this.messagesService.elaborateMessage({
          message,
          parser,
          writer,
          flow,
          file,
        });
      } catch (err) {
        if (err instanceof FileParsingError) {
          fileErrors.push(err);
        } else throw err;
      }
    }

    try {
      if (fileErrors.length) {
        await this.updateFile(file.id, {
          errorMessages: fileErrors.map((error) => error.message),
          status: 'fail',
        });
      } else {
        await this.updateFile(file.id, {
          status: 'success',
          errorMessages: null,
        });
      }
    } catch {
      throw new RunRetryError(`Errore nell'aggiornamento del file ${file.id}`);
    }
  }
}
