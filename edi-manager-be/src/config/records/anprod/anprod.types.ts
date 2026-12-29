export interface AnprodMessageData {
  beginMessage: AnprodBgmData;
  additionalReceivers: AnprodDisData[] | null;
  provider: AnprodNasData;
  articles: (AnprodLiaData & {
    subdetails: AnprodLisData[] | null;
    additionalInformation: AnprodImdData | null;
  })[];
}

export type AnprodBgmData = {
  lineIdentifier: 'BGM';
  senderEdiCode: string;
  senderEdiCodeType: string;
  senderReverseRoutingEdiCode: string | null;
  receiverEdiCode: string;
  receiverEdiCodeType: string;
  receiverReverseRoutingEdiCode: string | null;
  ediRecordType: 'ANPROD';
  documentId: string;
  date: Date;
  time: number | null;
  validityDate: Date | null;
  validityTime: Date | null;
};
export type AnprodBgmFields = keyof AnprodBgmData;

export type AnprodDisData = {
  lineIdentifier: 'DIS';
  receiverEdiCode: string;
  receiverEdiCodeType: string;
  receiverReverseRoutingEdiCode: string | null;
};
export type AnprodDisFields = keyof AnprodDisData;

export type AnprodNasData = {
  lineIdentifier: 'NAS';
  ediCode: string;
  ediCodeType: 'ZZ' | '14' | 'VA' | '91' | '92';
  businessName: string | null;
  address: string | null;
  city: string | null;
  province: string | null;
  postalCode: string | null;
  country: string | null;
};
export type AnprodNasFields = keyof AnprodNasData;

export type AnprodLiaData = {
  lineIdentifier: 'LIA';
  consumerUnitEan: string;
  consumerUnitEanType: 'EN' | 'UP' | null;
  tradeUnitEan: string | null;
  supplierItemCode: string;
  producerItemCode: string;
  categoryCode: string;
  categoryDescription: string | null;
  productDescription: string;
  piecesPerCarton: number | null;
  cartonsPerLayer: number | null;
  cartonsPerPallet: number | null;
  minimumOrderQuantity: number;
  minimumOrderQuantityUnit: 'CT' | 'PCE' | 'KGM' | 'MTR' | 'LTR' | 'CU' | 'TU';
  incrementMultiple: number;
  unitPrice: number;
  priceType: 'AAA' | 'AAB';
  currencyCode: string;
  unitPriceUnit: 'CT' | 'PCE' | 'KGM' | 'MTR' | 'LTR' | 'CU' | 'TU';
  secondaryUnitPrice: number | null;
  secondaryPriceType: 'AAA' | 'AAB' | null;
  secondaryCurrencyCode: string | null;
  secondaryUnitPriceUnit:
    'CT' | 'PCE' | 'KGM' | 'MTR' | 'LTR' | 'CU' | 'TU' | null;
  orderStartDate: Date | null;
  orderEndDate: Date | null;
  productType: '1' | '2' | '3';
  promotionalFlag: '1' | null;
  modelCode: string;
  brand: string;
  vatRate: number;
  vatExemptionCode: string | null;
  grossWidth: number;
  grossHeight: number;
  grossDepth: number;
  netWidth: number | null;
  netHeight: number | null;
  netDepth: number | null;
  dimensionsUnit: 'CT' | 'PCE' | 'KGM' | 'MTR' | 'CMT' | 'LTR' | 'CU' | 'TU';
  grossWeight: number;
  netWeight: number | null;
  weightUnit: 'CT' | 'PCE' | 'KGM' | 'MTR' | 'LTR' | 'CU' | 'TU';
  subPackagesPerCarton: number | null;
  availabilityStartDate: Date | null;
  replacedSupplierItemCode: string | null;
  layersPerPallet: number | null;
  warrantyMonths: number | null;
  raeeFlag: 'N' | 'Y';
  raeeAmount: number | null;
  siaeFlag: 'N' | 'Y';
  siaeAmount: number | null;
};
export type AnprodLiaFields = keyof AnprodLiaData;

export type AnprodLisData = {
  lineIdentifier: 'LIS';
  consumerUnitEan: string;
  consumerUnitEanType: 'EN' | 'UP';
  supplierItemCode: string;
  quantity: number;
  quantityUnit: 'CT' | 'PCE' | 'KGM' | 'MTR' | 'LTR' | 'CU' | 'TU';
};
export type AnprodLisFields = keyof AnprodLisData;

export type AnprodImdData = {
  lineIdentifier: 'IMD';
  title: string | null;
  language: string | null;
  author: string | null;
  artist: string | null;
  publisher: string | null;
  mediaFormat: string | null;
  label: string | null;
  genre: string | null;
};
export type AnprodImdFields = keyof AnprodImdData;
