import { Models } from '@/prisma-pidoc/contract.js';
import { Scalars } from '@prisma/orm-postgres/components';

export type PiOdv = Scalars<Models.public_PiOdv>;
export type PiOdvTesti = Scalars<Models.public_PiOdvTesti>;
export type PiOdvPartner = Scalars<Models.public_PiOdvPartner>;
export type PiOdvRow = Scalars<Models.public_PiOdvRow>;
export type PiOdvRowScadd = Scalars<Models.public_PiOdvRowScadd>;
export type PiOdvRowTesti = Scalars<Models.public_PiOdvRowTesti>;

export interface CreatePidocOdvBodyMapped {
  belnr001: string;
  datum012: string;
  orgid008: string;
  orgid007: string;
  orgid006: string;
  orgid012: 'Y020' | 'Y002';
  curcy: string;
  datum002: string;
  datum016: string;
  zterm: string;
  vsart: string;
  augru: string;
  zuonr: string;
  flgImport: number;
  cEdiFile: string;
  cInsertDate: Date;
}
export interface CreatePidocOdvBody {
  documentId: string;
  documentDate: Date;
  commercialOrganization: string;
  distributionChannel: string;
  commoditySector: string;
  billingDate: Date | null;
  sellOrderType: 'Y020' | 'Y002';
  currency: 'EUR';
  deliveryPriority: '01';
  paymentTerms: string;
  attribution: string;
  orderReason: '' | 'ZCE';
  deliveryDate: Date;
  pidocImportFlag: number;
  ediFilename: string;
}

export interface CreatePidocOdvTestiBodyMapped {
  fkOdv: number;
  tdid: string;
  tdline: string;
  cInsertDate: Date;
}
export interface CreatePidocOdvTestiBody {
  orderNumber: number;
  noteType: 'ZT10' | 'Y001';
  note: string;
}

export interface CreatePidocOdvPartnerBodyMapped {
  fkOdv: number;
  parvw: 'AG' | 'WE';
  partn: string;
  name1: string;
  name2: string;
  stras: string;
  ort01: string;
  regio: string;
  pstlz: string;
  land1: string;
  telf1: string;
  cInsertDate: Date;
}
export interface CreatePidocOdvPartnerBody {
  orderNumber: number;
  partnerType: 'AG' | 'WE';
  customerNumber: string;
}

export interface CreatePidocOdvRowBodyMapped {
  fkOdv: number;
  posex: number;
  idtnr001: string;
  idtnr002: string;
  idtnr003: string;
  ktext: string;
  menge: string;
  menee: string;
  pstyv: 'ZK38' | 'Z038' | '';
  werks: string;
  lgort: string;
  abgru: string;
  ktgrm: string;
  taxm1: string;
  cInsertDate: Date;
}
export interface CreatePidocOdvRowBody {
  orderNumber: number;
  position: number;
  articleCode?: string;
  articleDescription?: string;
  articleEan?: string;
  articleQuantity: number;
  division: string;
  discountFlag: 'ZK38' | 'Z038' | '';
}

export interface CreatePidocOdvRowScaddBodyMapped {
  fkOdv: number;
  fkPosex: number;
  cSeq: number;
  alckz: '+';
  kschl: 'ZP08' | 'EDI1';
  krate: string;
  betrg: string;
  kperc: string;
  cInsertDate: Date;
}
export interface CreatePidocOdvRowScaddBody {
  orderNumber: number;
  position: number;
  unitPrice: number;
  priceCondition: 'ZP08' | 'EDI1';
}

export interface CreatePidocOdvRowTestiBodyMapped {
  fkOdv: number;
  tdid: 'ZR01';
  fkPosex: number;
  tdline: string;
  cInsertDate: Date;
}
export interface CreatePidocOdvRowTestiBody {
  orderNumber: number;
  position: number;
  note: string;
}
