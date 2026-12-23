import { Injectable } from '@nestjs/common';
import type { PartialFlow, Union } from '../flows/flows.types.js';
import { LocalFetcher } from './factory/LocalFetcher.js';
import { Fetcher, FetcherConfig } from './fetchers.types.js';

// TODO: capire limit su file (extension? filesize?)

@Injectable()
export class FetchersService {
  private readonly fetchers: Partial<Record<Union, Fetcher<FetcherConfig>>> = {
    ediel: new LocalFetcher({
      source: 'LOCAL',
      basePath: '/files/metel',
    }),
    metel: new LocalFetcher({
      source: 'LOCAL',
      basePath: '/files/ediel',
    }),
  };

  getFetcher(flow: PartialFlow): Fetcher<FetcherConfig> | null {
    return this.fetchers[flow.union] ?? null;
  }
}
