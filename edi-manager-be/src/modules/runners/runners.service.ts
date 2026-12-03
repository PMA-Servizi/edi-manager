import { Injectable } from '@nestjs/common';
import type { Flow } from '../flows/flows.types.js';
import { FetchersService } from '../fetchers/fetchers.service.js';
import { FilesService } from '../files/files.service.js';
import { ParsersService } from '../parsers/parsers.service.js';
import { MessagesService } from '../messages/messages.service.js';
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
      const newFile = await this.filesService.createFile({
        filename: file.filename,
        source: file.source,
        runId,
      });
      const fileErrors: FileParsingError[] = [];

      try {
        // 4. Ricava i messaggi del file
        const textMessages = parser.getMessages(newFile.id, file.content);

        for (const textMessage of textMessages) {
          // 5. Valuta ogni messaggio
          // TODO: capire dove salvare skippedMessages
          // TODO: aggiungere EDI tags alla config dei campi?
          // TODO: completare update in success dei file
          // TODO: aggiungere EDI tags e position negli errori dei messaggi
          const message = await this.messagesService.createMessage({
            fileId: newFile.id,
            lines: textMessage.lines,
          });
          const messageErrors: MessageParsingError[] = [];

          try {
            // 6. Ricava i dati dal messaggio
            const messageData = await parser.parseMessage(message);
            console.dir(messageData, { depth: null });

            // TODO: carica dati parsati su DB
          } catch (err) {
            if (err instanceof MessageParsingError) {
              if (err.errors?.length) {
                err.errors.forEach((error) =>
                  messageErrors.push(new MessageParsingError(error.message)),
                );
              } else {
                messageErrors.push(err);
              }
            } else throw err;
          }

          if (messageErrors.length) {
            await this.messagesService.updateMessage(message.id, {
              errorMessages: messageErrors.map((err) => err.message),
              status: 'fail',
            });
            fileErrors.push(
              new FileParsingError(
                `Errore nel parsing del messaggio con id ${message.id}`,
              ),
            );
          } else {
            await this.messagesService.updateMessage(message.id, {
              status: 'success',
            });
          }
        }
      } catch (err) {
        if (err instanceof FileParsingError) {
          if (err.errors?.length) {
            err.errors.forEach((error) =>
              fileErrors.push(new FileParsingError(error.message)),
            );
          } else {
            fileErrors.push(err);
          }
        } else throw err;
      }

      if (fileErrors.length) {
        await this.filesService.updateFile(newFile.id, {
          errorMessages: fileErrors.map((error) => error.message),
          status: 'fail',
        });
        throw new FlowExecutionError(
          `Errore nel parsing del file con id ${newFile.id}`,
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
