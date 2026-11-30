import { Injectable } from '@nestjs/common';
import type { Flow } from '../flows/flows.types.js';
import { FetchersService } from '../fetchers/fetchers.service.js';
import { FilesService } from '../files/files.service.js';
import { ParsersService } from '../parsers/parsers.service.js';
import { MessagesService } from '../messages/messages.service.js';
import { LinesService } from '../lines/lines.service.js';
import { FlowExecutionError } from '@/shared/errors.js';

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
    console.log('Running flow: ', flow.id);

    // TODO: da capire come filtrare solo certi file. Per data? Eliminare quelli elaborati?
    const files = await this.fetchersService.getFetcher(flow).fetchFiles(flow);

    // TODO: fai errori diversi per files, messages e flows. Migrare erorr_message da stringa a array di stringhe

    for (const file of files) {
      const fileId = await this.filesService.createFile({
        filename: file.filename,
        source: file.source,
        runId,
      });

      const parser = this.parsersService.getParser(flow);
      if (!parser)
        throw new FlowExecutionError(
          `Parser non implementato per record ${flow.ediRecordType}`,
        );
      const textMessages = parser.getMessages(fileId, file.content);
      const messages = await this.messagesService.createMessages(
        textMessages.map(() => ({ fileId })),
      );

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
        const messageData = await parser.parseMessage(fullMessage);
        console.log(messageData);
        // TODO: carica dati parsati su DB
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
