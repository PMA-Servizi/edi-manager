import { Models } from '@/prisma-pidoc/contract.js';
import { Scalars } from '@prisma/orm-postgres/components';

export type PiOdv = Scalars<Models.public_PiOdv>;
export type PiOdvTesti = Scalars<Models.public_PiOdvTesti>;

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
