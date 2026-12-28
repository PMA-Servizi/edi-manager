import { Injectable } from '@nestjs/common';
import type { PartialFlow } from '../flows/flows.types.js';
import { FetchersService } from '../fetchers/fetchers.service.js';
import { FilesService } from '../files/files.service.js';
import { ParsersService } from '../parsers/parsers.service.js';
import {
  FlowExecutionError,
  RunExecutionError,
  RunRetryError,
} from '@/shared/errors.js';
import { Run } from '../runs/runs.types.js';
import { WritersService } from '../writers/writers.service.js';

// TODO: capire clean up jobs per pulizia entità dopo un tot

@Injectable()
export class RunnersService {
  constructor(
    private readonly fetchersService: FetchersService,
    private readonly parsersService: ParsersService,
    private readonly filesService: FilesService,
    private readonly writersService: WritersService,
  ) {}

  async checkFlowImplementation(flow: PartialFlow) {
    if (flow.operation === 'download') {
      if (!this.fetchersService.getFetcher(flow)) return false;
      if (!this.parsersService.getParser(flow)) return false;
      if (!this.writersService.getWriter(flow)) return false;
    } else {
      // TODO: complete check with other factories
    }

    return true;
  }

  async runFlow(flow: PartialFlow, runId: string) {
    if (flow.operation === 'download') await this.runDownloadFlow(flow, runId);
    else await this.runUploadFlow(flow, runId);
  }

  async retryFlow(flow: PartialFlow, run: Run) {
    if (flow.operation === 'download') await this.retryDownloadFlow(flow, run);
    else await this.retryUploadFlow(flow, run);
  }

  async runDownloadFlow(flow: PartialFlow, runId: string) {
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
    const writer = this.writersService.getWriter(flow);
    if (!writer)
      throw new FlowExecutionError(
        `Writer non implementato per record ${flow.ediRecordType}`,
      );

    // TODO: da capire come filtrare solo certi file. Per data? Eliminare quelli elaborati?
    const files = await fetcher.fetchFiles(flow);

    const runErrors: RunExecutionError[] = [];
    for (const file of files) {
      try {
        await this.filesService.elaborateFile({
          file,
          runId,
          parser,
          writer,
          flowId: flow.id,
        });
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

  async retryDownloadFlow(flow: PartialFlow, run: Run) {
    const parser = this.parsersService.getParser(flow);
    if (!parser)
      throw new RunRetryError(
        `Parser non implementato per record ${flow.ediRecordType}`,
      );
    const writer = this.writersService.getWriter(flow);
    if (!writer)
      throw new FlowExecutionError(
        `Writer non implementato per record ${flow.ediRecordType}`,
      );

    const filesToElaborate = run.files.filter(
      (file) => file.status === 'edited' || file.status === 'fail',
    );

    console.log(run, filesToElaborate);

    const runErrors: RunExecutionError[] = [];
    for (const file of filesToElaborate) {
      try {
        await this.filesService.retryFile({ file, parser, writer, run });
      } catch (err) {
        if (err instanceof RunExecutionError) {
          runErrors.push(err);
        } else if (err instanceof Error) throw new RunRetryError(err.message);
        else throw err;
      }
    }

    if (runErrors.length)
      throw new RunRetryError(
        `Errore nell'aggiornamento della run ${run.id}`,
        runErrors,
      );
  }

  async runUploadFlow(flow: PartialFlow, runId: string) {
    console.log(flow, runId);
    // TODO
    // fetch data -> read from PidocDB
    // create messages from data
    // create file from messages
    // push the file
  }

  async retryUploadFlow(flow: PartialFlow, run: Run) {
    console.log(flow, run);
    // TODO
  }
}
