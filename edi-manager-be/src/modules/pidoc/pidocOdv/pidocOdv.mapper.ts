import { Injectable } from '@nestjs/common';
import {
  CreatePidocOdvBody,
  CreatePidocOdvBodyMapped,
  CreatePidocOdvPartnerBody,
  CreatePidocOdvPartnerBodyMapped,
  CreatePidocOdvRowBody,
  CreatePidocOdvRowBodyMapped,
  CreatePidocOdvRowScaddBody,
  CreatePidocOdvRowScaddBodyMapped,
  CreatePidocOdvRowTestiBody,
  CreatePidocOdvRowTestiBodyMapped,
  CreatePidocOdvTestiBody,
  CreatePidocOdvTestiBodyMapped,
} from './pidocOdv.types.js';
import { toFormattedDate } from '@/utils/dates.utils.js';

@Injectable()
export class PidocOdvMapper {
  odvToDbBody(body: CreatePidocOdvBody): CreatePidocOdvBodyMapped {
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

  odvTestiToDbBody(
    body: CreatePidocOdvTestiBody,
  ): CreatePidocOdvTestiBodyMapped {
    return {
      fkOdv: body.orderNumber,
      tdid: body.noteType,
      tdline: body.note,
      cInsertDate: new Date(),
    };
  }

  odvPartnerToDbBody(
    body: CreatePidocOdvPartnerBody,
  ): CreatePidocOdvPartnerBodyMapped {
    return {
      fkOdv: body.orderNumber,
      parvw: body.partnerType,
      partn: body.customerNumber,
      name1: '',
      name2: '',
      stras: '',
      ort01: '',
      regio: '',
      pstlz: '',
      land1: '',
      telf1: '',
      cInsertDate: new Date(),
    };
  }

  odvRowToDbBody(body: CreatePidocOdvRowBody): CreatePidocOdvRowBodyMapped {
    return {
      fkOdv: body.orderNumber,
      posex: body.position * 100,
      idtnr001: '',
      idtnr002: body.articleCode ?? 'NONTROVATO',
      idtnr003: body.articleEan ?? '',
      ktext: body.articleDescription ?? '',
      menge: String(body.articleQuantity),
      menee: 'PCE',
      pstyv: body.discountFlag,
      werks: body.division,
      lgort: body.articleCode ? 'M001' : '',
      abgru: '',
      ktgrm: '',
      taxm1: '',
      cInsertDate: new Date(),
    };
  }

  odvRowScaddToDbBody(
    body: CreatePidocOdvRowScaddBody,
  ): CreatePidocOdvRowScaddBodyMapped {
    return {
      fkOdv: body.orderNumber,
      fkPosex: body.position * 100,
      cSeq: body.position * 10,
      alckz: '+',
      kschl: body.priceCondition,
      krate: String(body.unitPrice),
      betrg: '',
      kperc: '',
      cInsertDate: new Date(),
    };
  }

  odvRowTestiToDbBody(
    body: CreatePidocOdvRowTestiBody,
  ): CreatePidocOdvRowTestiBodyMapped {
    return {
      fkOdv: body.orderNumber,
      fkPosex: body.position * 100,
      tdid: 'ZR01',
      tdline: body.note,
      cInsertDate: new Date(),
    };
  }
}
