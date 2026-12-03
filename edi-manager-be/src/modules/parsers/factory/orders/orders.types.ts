import { Minutes } from '@/modules/lines/lines.types.js';

export interface OrdersMessageData {
  beginMessage: OrdersBgmData;
  record?: OrdersRffData | null;
  contractReferences: OrdersRfcData[] | null;
  provider: OrdersNasData & { contacts: OrdersCtaData[] | null };
  buyer: OrdersNabData & { contacts: OrdersCtaData[] | null };
  receiver: OrdersNadData & { contacts: OrdersCtaData[] | null };
  holder: OrdersNaiData | null;
  intermediateCollectionPoint: OrdersNacData | null;
  deliveryWarehouse: OrdersNamData | null;
  deliveryDate: OrdersDtmData;
  headerNotes: OrdersFtxData[] | null;
  payments: OrdersPatData[] | null;
  deliveryConditions: OrdersTodData[] | null;
  messageLines: (OrdersLinData & {
    measures: OrdersMeaData[] | null;
    packagings: OrdersPacData[] | null;
    deliveryDates: OrdersDtrData[] | null;
    dicounts: OrdersAldData[] | null;
    notes: OrdersFtlData | null;
    deliveryPoints:
      (OrdersLocData & { deliveryDates: OrdersDtlData[] | null })[] | null;
  })[];
  amount: OrdersMoaData | null;
  summary: OrdersCntData | null;
}

export type OrdersBgmData = {
  lineIdentifier: 'BGM';
  senderEdiCode: string;
  senderEdiCodeType: string;
  senderReverseRoutingEdiCode: string | null;
  receiverEdiCode: string;
  receiverEdiCodeType: string;
  receiverReverseRoutingEdiCode: string | null;
  ediRecordType: 'ORDERS';
  documentId: string;
  date: Date;
  time: Minutes | null;
  orderType: string | null;
};
export type OrdersBgmFields = keyof OrdersBgmData;

export type OrdersRffData = {
  lineIdentifier: 'RFF';
  promotionalFlag: 'P' | 'AAG' | 'BID' | '' | null | 'VN';
  supplierOrderId: string | null;
  supplierOrderDate: Date | null;
  supplierOrderTime: Minutes | null;
  referenceOrderId: string | null;
  referenceOrderDate: Date | null;
  referenceOrderTime: Minutes | null;
  supplierProposalId: string | null;
  customerProposalId: string | null;
};
export type OrdersRffFields = keyof OrdersRffData;

export type OrdersRfcData = {
  lineIdentifier: 'RFC';
  contractNumber: string;
  contractStartDate: Date | null;
  contractEndDate: Date | null;
};
export type OrdersRfcFields = keyof OrdersRfcData;

export type OrdersNasData = {
  lineIdentifier: 'NAS';
  ediCode: string;
  ediCodeType: 'ZZ' | '14' | 'VA' | '91' | '92';
  businessName: string | null;
  address: string | null;
  city: string | null;
  province: string | null;
  postalCode: string | null;
  country: string | null;
  lineFiller: null;
};
export type OrdersNasFields = keyof OrdersNasData;

export type OrdersCtaData = {
  lineIdentifier: 'CTA';
  contactType: 'AP' | 'IC' | 'OC' | 'SA' | 'SD' | null;
  telephone: string | null;
  fax: string | null;
  telex: string | null;
  email: string | null;
  contactName: string | null;
};
export type OrdersCtaFields = keyof OrdersCtaData;

export type OrdersNabData = {
  lineIdentifier: 'NAB';
  ediCode: string;
  ediCodeType: 'ZZ' | '14' | 'VA' | '91' | '92';
  businessName: string | null;
  address: string | null;
  city: string | null;
  province: string | null;
  postalCode: string | null;
  country: string | null;
  lineFiller: null;
};
export type OrdersNabFields = keyof OrdersNabData;

export type OrdersNadData = {
  lineIdentifier: 'NAD';
  ediCode: string;
  ediCodeType: 'ZZ' | '14' | 'VA' | '91' | '92';
  businessName: string | null;
  address: string | null;
  city: string | null;
  province: string | null;
  postalCode: string | null;
  country: string | null;
  lineFiller: null;
};
export type OrdersNadFields = keyof OrdersNadData;

export type OrdersNaiData = {
  lineIdentifier: 'NAI';
  ediCode: string;
  ediCodeType: 'ZZ' | '14' | 'VA' | '91' | '92';
  businessName: string;
  address: string;
  city: string;
  province: string;
  postalCode: string | null;
  country: string | null;
  lineFiller: null;
};
export type OrdersNaiFields = keyof OrdersNaiData;

export type OrdersNacData = {
  lineIdentifier: 'NAC';
  ediCode: string;
  ediCodeType: 'ZZ' | '14' | 'VA' | '91' | '92';
  businessName: string;
  address: string;
  city: string;
  province: string;
  postalCode: string | null;
  country: string | null;
  lineFiller: null;
};
export type OrdersNacFields = keyof OrdersNacData;

export type OrdersNamData = {
  lineIdentifier: 'NAM';
  ediCode: string;
  ediCodeType: 'ZZ' | '14' | 'VA' | '91' | '92';
  businessName: string | null;
  address: string | null;
  city: string | null;
  province: string | null;
  postalCode: string | null;
  country: string | null;
  lineFiller: null;
};
export type OrdersNamFields = keyof OrdersNamData;

export type OrdersDtmData = {
  lineIdentifier: 'DTM';
  deliveryDate: Date;
  deliveryTime: Minutes | null;
  deliveryDateType: '002' | '064' | '069';
  secondaryDeliveryDate: Date | null;
  secondaryDeliveryTime: Minutes | null;
  secondaryDeliveryDateType: '063' | null;
};
export type OrdersDtmFields = keyof OrdersDtmData;

export type OrdersFtxData = {
  lineIdentifier: 'FTX';
  notesTypes: 'EUR' | 'ZZZ' | 'PMT' | 'ZZA' | 'ZZB' | 'AER' | 'GC';
  notes: string;
};
export type OrdersFtxFields = keyof OrdersFtxData;

export type OrdersPatData = {
  lineIdentifier: 'PAT';
  conditionsType: '20' | '21' | '22' | '10E';
  dueDate: Date;
  termsReference: '1' | '5' | '9' | '21' | '66' | '70' | '81' | null;
  timeReference: '1' | '3' | '6' | '7' | '12E' | null;
  timeUnit: 'D' | 'W' | 'M' | 'Y' | null;
  timeUnitAmount: number | null;
  amount: number;
  currencyCode: string | null;
  percentage: number | null;
  description: string | null;
  bankCode: string | null;
  bankDescription: string | null;
  factor: string | null;
  paymentCode: '1' | '35' | null;
  paymentsMethod:
    '10' | '20' | '23' | '30' | '31' | '42' | '70' | '15E' | '74' | '97' | null;
};
export type OrdersPatFields = keyof OrdersPatData;

export type OrdersTodData = {
  lineIdentifier: 'TOD';
  deliveryConditions: '2' | '3';
  deliveryCostType: 'PP' | 'CC';
  transportConditions: string | null;
  deliveryNotes: string;
  secondaryDeliveryNotes: string;
};
export type OrdersTodFields = keyof OrdersTodData;

export type OrdersLinData = {
  lineIdentifier: 'LIN';
  lineNumber: number;
  consumerUnitEan: string | null;
  consumerUnitEanType: 'EN' | 'UP' | null;
  tradeUnitEan: string | null;
  supplierItemCode: string;
  distributorItemCode: string | null;
  itemDescription: string;
  promotionalFlag: 'P' | 'V' | '' | null;
  orderedQuantity: number;
  orderedQuantityUnit: 'CT' | 'PCE' | 'KGM' | 'MTR' | 'LTR' | 'CU' | 'TU';
  unitPrice: number;
  priceType: 'AAA' | 'AAB';
  unitPriceUnit: 'CT' | 'PCE' | 'KGM' | 'MTR' | 'LTR' | 'CU' | 'TU';
  consumerUnitsPerTradeUnit: number | null;
  lineActionCode: 'R' | 'A' | 'M' | null;
  confirmedQuantity: number | null;
  confirmedQuantityUnit:
    'CT' | 'PCE' | 'KGM' | 'MTR' | 'LTR' | 'CU' | 'TU' | null;
  secondaryUnitPrice: number | null;
  secondaryPriceType: 'AAB' | 'AAA' | null;
  secondaryUnitPriceUnit:
    'CT' | 'PCE' | 'KGM' | 'MTR' | 'LTR' | 'CU' | 'TU' | null;
};
export type OrdersLinFields = keyof OrdersLinData;

export type OrdersMeaData = {
  lineIdentifier: 'MEA';
  measureQualifier: 'PD';
  dimensionType:
    'DI' | 'DP' | 'HT' | 'LN' | 'TH' | 'AAB' | 'AAA' | 'WD' | 'LAY' | 'ULY';
  measureMeaning: '3' | '4' | null;
  measureUnit:
    'PCE' | 'MMT' | 'CMT' | 'MTR' | 'MTK' | 'MTQ' | 'GRM' | 'KGM' | 'LTR';
  measureValue: number;
  minLimit: number | null;
  maxLimit: number | null;
};
export type OrdersMeaFields = keyof OrdersMeaData;

export type OrdersPacData = {
  lineIdentifier: 'PAC';
  packagesQuantity: number;
  packagingInfo: '50' | '51' | '52' | null;
  packagingConditions: '1' | '2' | '3' | '4E' | '5E' | '6E' | '7E' | null;
  packagingType:
    '08' | '09' | '201' | 'PK' | 'PA' | 'DPE' | '200' | '203' | null;
  returnPackagingPaymentResponsibility: '1' | '2' | '3' | null;
};
export type OrdersPacFields = keyof OrdersPacData;

export type OrdersDtrData = {
  lineIdentifier: 'DTR';
  deliveryDate: Date;
  deliveryTime: Minutes | null;
  deliveryDateType: '002' | '064' | '069';
  secondaryDeliveryDate: Date | null;
  secondaryDeliveryTime: Minutes | null;
  secondaryDeliveryDateType: '063' | null;
  deliveryQuantity: number | null;
};
export type OrdersDtrFields = keyof OrdersDtrData;

export type OrdersAldData = {
  lineIdentifier: 'ALD';
  adjustmentIndicator: 'A' | 'C' | 'N';
  description: string | null;
  sequenceIndicator: number | null;
  adjustmentType:
    | 'DI'
    | 'VAB'
    | 'TD'
    | 'PAD'
    | 'FC'
    | 'EAB'
    | 'AEO'
    | 'SIAE'
    | 'ABZ'
    | 'COB'
    | null;
  amount: number | null;
  percentage: number | null;
  basePrice: number;
};
export type OrdersAldFields = keyof OrdersAldData;

export type OrdersFtlData = {
  lineIdentifier: 'FTL';
  notes: string;
};
export type OrdersFtlFields = keyof OrdersFtlData;

export type OrdersLocData = {
  lineIdentifier: 'LOC';
  ediCode: string;
  ediCodeType: 'ZZ' | '14' | 'VA' | '91' | '92';
  businessName: string | null;
  address: string | null;
  city: string | null;
  province: string | null;
  postalCode: string | null;
  country: string | null;
  splitQuantity: number;
  splitQuantityUnit: 'CT' | 'PCE' | 'KGM' | 'MTR' | 'LTR' | 'CU' | 'TU' | null;
};
export type OrdersLocFields = keyof OrdersLocData;

export type OrdersDtlData = {
  lineIdentifier: 'DTL';
  deliveryDate: Date;
  deliveryTime: Minutes | null;
  deliveryDateType: '002' | '064' | '069';
  secondaryDeliveryDate: Date | null;
  secondaryDeliveryTime: Minutes | null;
  secondaryDeliveryDateType: '063' | null;
  deliveryQuantity: number | null;
};
export type OrdersDtlFields = keyof OrdersDtlData;

export type OrdersMoaData = {
  lineIdentifier: 'MOA';
  amountQualifier: '22';
  amount: number;
  currencyCode: string;
};
export type OrdersMoaFields = keyof OrdersMoaData;

export type OrdersCntData = {
  lineIdentifier: 'CNT';
  totalOrderedQuantity: number | null;
  totalOrderedQuantityUnit:
    'CT' | 'PCE' | 'KGM' | 'MTR' | 'LTR' | 'CU' | 'TU' | null;
  totalLines: number | null;
};
export type OrdersCntFields = keyof OrdersCntData;

export interface OrdersLineDataMap {
  BGM: OrdersBgmData;
  RFF: OrdersRffData;
  RFC: OrdersRfcData;
  NAS: OrdersNasData;
  CTA: OrdersCtaData;
  NAB: OrdersNabData;
  NAD: OrdersNadData;
  NAC: OrdersNacData;
  NAI: OrdersNaiData;
  NAM: OrdersNamData;
  FTX: OrdersFtxData;
  DTM: OrdersDtmData;
  PAT: OrdersPatData;
  TOD: OrdersTodData;
  LIN: OrdersLinData;
  MEA: OrdersMeaData;
  PAC: OrdersPacData;
  DTR: OrdersDtrData;
  ALD: OrdersAldData;
  FTL: OrdersFtlData;
  LOC: OrdersLocData;
  DTL: OrdersDtlData;
  MOA: OrdersMoaData;
  CNT: OrdersCntData;
}
export type OrdersLineData = OrdersLineDataMap[keyof OrdersLineDataMap];
