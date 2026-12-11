import { Injectable } from '@nestjs/common';
import type { PartialFlow } from '../flows/flows.types.js';
import { FETCHERS_CONFIG } from '@/config/fetchers.config.js';
import type { Fetcher } from './factory/Fetcher.js';

// TODO: capire limit su file (extension? filesize?)

@Injectable()
export class FetchersService {
  getFetcher(flow: PartialFlow): Fetcher | null {
    const fetcher = FETCHERS_CONFIG[flow.union];
    if (!fetcher) return null;
    return new fetcher.fetcherClass(fetcher.config);
  }
}
