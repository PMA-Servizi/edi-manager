import { Injectable } from '@nestjs/common';
import {
  CreatePidocOdvBody,
  CreatePidocOdvBodyMapped,
} from './pidocOdv.types.js';
import { toFormattedDate } from '@/utils/dates.utils.js';

@Injectable()
export class PidocOdvMapper {
  toDbBody(body: CreatePidocOdvBody): CreatePidocOdvBodyMapped {
    return {
      belnr001: body.documentId,
      datum012: toFormattedDate(body.documentDate),
      orgid008: body.commercialOrganization,
      orgid007: body.distributionChannel,
      orgid006: body.commoditySector,
      orgid012: body.sellOrderType,
      curcy: body.currency,
      datum002: toFormattedDate(body.deliveryDate),
      datum016: body.billingDate ? toFormattedDate(body.billingDate) : '',
      zterm: body.paymentTerms,
      vsart: body.deliveryPriority,
      augru: body.orderReason,
      zuonr: body.attribution,
      flgImport: body.pidocImportFlag,
      cEdiFile: body.ediFilename,
      cInsertDate: new Date(),
    };
  }
}
