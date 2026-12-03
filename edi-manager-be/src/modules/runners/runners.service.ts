import { Injectable } from '@nestjs/common';
import type { Flow } from '../flows/flows.types.js';
import { FetchersService } from '../fetchers/fetchers.service.js';
import { FilesService } from '../files/files.service.js';
import { ParsersService } from '../parsers/parsers.service.js';
import { FlowExecutionError, RunExecutionError } from '@/shared/errors.js';

// TODO: capire clean up jobs per pulizia entità dopo un tot

@Injectable()
export class RunnersService {
  constructor(
    private readonly fetchersService: FetchersService,
    private readonly parsersService: ParsersService,
    private readonly filesService: FilesService,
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
    else await this.runUploadFlow(flow, runId);
  }

  async runDownloadFlow(flow: Flow, runId: string) {
    // TODO: aggiungere stato edited a linee messaggi e file?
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

    // TODO: da capire come filtrare solo certi file. Per data? Eliminare quelli elaborati?
    const files = await fetcher.fetchFiles(flow);

    const runErrors: RunExecutionError[] = [];
    for (const file of files) {
      try {
        await this.filesService.elaborateFile({ file, runId, parser });
      } catch (err) {
        if (err instanceof RunExecutionError) {
          runErrors.push(err);
        } else throw err;
      }
    }

    if (runErrors.length) {
      throw new FlowExecutionError(
        `Errore nella run con id ${runId}`,
        runErrors,
      );
    }
  }

  async runUploadFlow(flow: Flow, runId: string) {
    console.log(flow, runId);
    // TODO
    // fetch data -> read from PidocDB
    // create messages from data
    // create file from messages
    // push the file
  }
}
