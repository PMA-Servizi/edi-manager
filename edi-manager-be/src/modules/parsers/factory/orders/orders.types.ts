import { Company } from '@/modules/companies/companies.types.js';
import { Customer } from '@/modules/customers/customers.types.js';

export interface OrdersMessageData {
  sender: Company;
  receiver: Customer;
}

export type OrdersBgmData = {
  lineIdentifier: 'BGM';
  senderEdiId: string;
  senderEdiIdType: string;
  senderReverseRoutingEdiId: string | null;
  receiverEdiId: string;
  receiverEdiIdType: string;
  receiverReverseRoutingEdiId: string | null;
  ediRecordType: 'ORDERS';
  documentId: string;
  date: string;
  time: string | null;
  orderType: string | null;
};
export type OrdersBgmFields = keyof OrdersBgmData;

export type OrdersRffData = {
  lineIdentifier: 'RFF';
  promotionalFlag: 'P' | 'AAG' | 'BID' | '' | null | 'VN';
  supplierOrderId: string | null;
  supplierOrderDate: string | null;
  supplierOrderTime: string | null;
  referenceOrderId: string | null;
  referenceOrderDate: string | null;
  referenceOrderTime: string | null;
  supplierProposalId: string | null;
  customerProposalId: string | null;
};
export type OrdersRffFields = keyof OrdersRffData;

export type OrdersLineData = OrdersBgmData | OrdersRffData;
