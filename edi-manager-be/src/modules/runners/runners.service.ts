import { Injectable } from '@nestjs/common';
import type { Flow } from '../flows/flows.types.js';
import { FetchersService } from '../fetchers/fetchers.service.js';
import { FilesService } from '../files/files.service.js';
import { ParsersService } from '../parsers/parsers.service.js';
import { MessagesService } from '../messages/messages.service.js';
import { LinesService } from '../lines/lines.service.js';
import {
  FileParsingError,
  FlowExecutionError,
  MessageParsingError,
} from '@/shared/errors.js';

// TODO: capire clean up jobs per pulizia entità dopo un tot

@Injectable()
export class RunnersService {
  constructor(
    private readonly fetchersService: FetchersService,
    private readonly parsersService: ParsersService,
    private readonly filesService: FilesService,
    private readonly messagesService: MessagesService,
    private readonly linesService: LinesService,
  ) {}

  async checkFlowImplementation(flow: Flow) {
    if (flow.operation === 'download') {
      if (!this.fetchersService.getFetcher(flow)) return false;
      if (!this.parsersService.getParser(flow)) return false;
      // TODO: complete check with other factories
    } else {
      // TODO: complete check with other factories
    }

    return true;
  }

  async runFlow(flow: Flow, runId: string) {
    if (flow.operation === 'download') await this.runDownloadFlow(flow, runId);
    else await this.runUploadFlow(flow);
  }

  async runDownloadFlow(flow: Flow, runId: string) {
    // 1. Ricava entità dalle factory
    const fetcher = this.fetchersService.getFetcher(flow);
    if (!fetcher)
      throw new FlowExecutionError(
        `Fetcher non implementato per consorzio ${flow.union}`,
      );
    const parser = this.parsersService.getParser(flow);
    if (!parser)
      throw new FlowExecutionError(
        `Parser non implementato per record ${flow.ediRecordType}`,
      );

    // 2. Fetch dei file del flow
    // TODO: da capire come filtrare solo certi file. Per data? Eliminare quelli elaborati?
    const files = await fetcher.fetchFiles(flow);

    // 3. Valuta ogni file
    for (const file of files) {
      const fileErrors: FileParsingError[] = [];
      const fileId = await this.filesService.createFile({
        filename: file.filename,
        source: file.source,
        runId,
      });

      // 4. Ricava i messaggi del file
      const textMessages = parser.getMessages(fileId, file.content);
      const messages = await this.messagesService.createMessages(
        textMessages.map(() => ({ fileId })),
      );

      // 5. Valuta ogni messaggio
      for (const [index, message] of messages.entries()) {
        await this.linesService.createLines({
          messageId: message.id,
          lines: textMessages[index].lines,
        });

        const fullMessage = await this.messagesService.getMessage(message.id);
        if (!fullMessage)
          throw new FlowExecutionError(
            `Non trovato il messaggio con id ${message.id}`,
          );

        // 6. Ricava i dati dal messaggio
        try {
          const messageData = await parser.parseMessage(fullMessage);
          console.log(messageData);
        } catch (err) {
          if (err instanceof MessageParsingError) {
            await this.messagesService.updateMessage(message.id, {
              errorMessages: err.errors?.map((err) => err.message),
              status: 'fail',
            });
            fileErrors.push(
              new FileParsingError(
                `Errore nel parsing del messaggio con id ${message.id}`,
                err.errors,
              ),
            );
          } else throw err;
        }
        // TODO: carica dati parsati su DB
      }

      if (fileErrors.length) {
        await this.filesService.updateFile(fileId, {
          errorMessages: fileErrors.map((error) => error.message),
          status: 'fail',
        });
        throw new FlowExecutionError(
          `Errore nel parsing del file con id ${fileId}`,
        );
      }
    }
  }

  async runUploadFlow(flow: Flow) {
    // TODO
    // fetch data -> read from PidocDB
    // create messages from data
    // create file from messages
    // push the file
  }
}
