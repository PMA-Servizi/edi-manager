import { Models } from '@/prisma-pidoc/contract.js';
import { Scalars } from '@prisma/orm-postgres/components';

export type PiOdv = Scalars<Models.public_PiOdv>;
export type PiOdvTesti = Scalars<Models.public_PiOdvTesti>;
export type PiOdvPartner = Scalars<Models.public_PiOdvPartner>;
export type PiOdvRow = Scalars<Models.public_PiOdvRow>;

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
  pstyv: 'ZK38' | 'Z038';
  werks: string;
  lgort: string;
  abgru: string;
  ktgrm: string;
  taxm1: string;
}
export interface CreatePidocOdvRowBody {
  orderNumber: number;
  position: number;
  articleCode?: string;
  articleDescription?: string;
  articleEan?: string;
  articleQuantity: number;
  division: string;
  discountFlag: 'ZK38' | 'Z038';
}
