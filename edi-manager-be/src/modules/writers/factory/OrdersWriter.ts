import { Injectable } from '@nestjs/common';
import { OrdersMessageData } from '@/modules/parsers/factory/orders/orders.types.js';
import { PidocOdvService } from '@/modules/pidoc/pidocOdv/pidocOdv.service.js';
import { Writer } from '../writers.types.js';
import { CompaniesService } from '@/modules/companies/companies.service.js';
import { MessageSkipError } from '@/shared/errors.js';
import { CustomersService } from '@/modules/customers/customers.service.js';
import { Company } from '@/modules/companies/companies.types.js';
import { Customer } from '@/modules/customers/customers.types.js';
import { DbUtilsService } from '@/modules/dbUtils/dbUtils.service.js';
import { PidocTx } from '@/prisma-pidoc/pidocDb.js';
import { CreatePidocOdvBody } from '@/modules/pidoc/pidocOdv/pidocOdv.types.js';
import { Flow } from '@/modules/flows/flows.types.js';
import { PartialFile } from '@/modules/files/files.types.js';

@Injectable()
export class OrdersWriter implements Writer {
  constructor(
    private readonly dbUtilsSerivce: DbUtilsService,
    private readonly companiesService: CompaniesService,
    private readonly customersService: CustomersService,
    private readonly pidocOdvService: PidocOdvService,
  ) {}

  async writeMessageData(
    messageData: OrdersMessageData,
    flow: Flow,
    file: PartialFile,
  ): Promise<void> {
    const { sender, receiver } = await this.validateMessage(messageData, flow);

    await this.dbUtilsSerivce.runPidocTransaction(async (tx) => {
      await this.insertPiOdv(tx, messageData, sender, file);
      await this.insertPiOdvTesti(tx, messageData);
      await this.insertPiOdvPartner(tx, messageData);
      for (const article of messageData.messageLines) {
        await this.insertPiOdvRow(tx, messageData);
        await this.insertPiOdvRowScadd(tx, messageData);
        await this.insertPiOdvRowTesti(tx, messageData);
      }
    });
  }

  async validateMessage(
    messageData: OrdersMessageData,
    flow: Flow,
  ): Promise<{ sender: Company; receiver: Customer }> {
    const sender = await this.companiesService.getCompanyByEdiCode(
      messageData.beginMessage.senderEdiCode,
    );
    if (!sender)
      throw new MessageSkipError(
        `Sender with edi code ${messageData.beginMessage.senderEdiCode} not found in companies`,
      );

    const receiver = await this.customersService.getCustomerByEdiCode(
      messageData.beginMessage.receiverEdiCode,
    );
    if (!receiver)
      throw new MessageSkipError(
        `Receiver with edi code ${messageData.beginMessage.receiverEdiCode} not found in customers`,
      );

    if (
      !flow.customers
        .map((customer) => customer.gln)
        .includes(messageData.beginMessage.receiverEdiCode)
    )
      throw new MessageSkipError(
        `Receiver with edi code ${messageData.beginMessage.receiverEdiCode} not active for flow with id ${flow.id}`,
      );
    return { receiver, sender };
  }

  async insertPiOdv(
    tx: PidocTx,
    messageData: OrdersMessageData,
    sender: Company,
    file: PartialFile,
  ) {
    // TODO:
    // verificare se receiver.ediCode va transcodato (capire a quali entità si riferiscono i transcode)
    // verificare se buyer.ediCode va transcodato (capire a quali entità si riferiscono i transcode)
    // verificare se per leroymerlin è fondamentale togliere IT dal nome del file edi
    // verificare se flag 3 per nuovi ordini è corretto se viene ignorato. Non basta non fare la run? Perchè creare l'ordine comunque?

    const deliveryDate =
      messageData.deliveryDate.secondaryDeliveryDateType === '063' &&
      messageData.deliveryDate.secondaryDeliveryDate !== null
        ? messageData.deliveryDate.deliveryDate
        : (messageData.deliveryDate.secondaryDeliveryDate as Date);

    const isPromo = messageData.record?.promotionalFlag === 'P';
    const orderReason = isPromo ? 'ZCE' : '';

    const notes = messageData.messageLines
      .map((line) => line?.notes?.notes)
      .join('');

    const isCustomOrder =
      isPromo ||
      notes.includes('DIGITAL STORE') ||
      messageData.record?.referenceOrderId?.includes(' di ');
    const sellOrderType = isCustomOrder ? 'Y020' : 'Y002';

    const body: CreatePidocOdvBody = {
      documentId: messageData.beginMessage.documentId,
      documentDate: messageData.beginMessage.date,
      commercialOrganization: sender.commercialOrganization,
      distributionChannel: sender.distributionChannel,
      commoditySector: sender.commoditySector,
      currency: 'EUR',
      deliveryPriority: '01',
      paymentTerms: '',
      attribution: '',
      deliveryDate,
      billingDate: null,
      pidocImportFlag: 0,
      ediFilename: file.filename,
      orderReason,
      sellOrderType,
    };
    await this.pidocOdvService.createPidocOdv(body, tx);
  }
  async insertPiOdvTesti(tx: PidocTx, messageData: OrdersMessageData) {
    // TODO
  }
  async insertPiOdvPartner(tx: PidocTx, messageData: OrdersMessageData) {
    // TODO
  }
  async insertPiOdvRow(tx: PidocTx, messageData: OrdersMessageData) {
    // TODO
  }
  async insertPiOdvRowScadd(tx: PidocTx, messageData: OrdersMessageData) {
    // TODO
  }
  async insertPiOdvRowTesti(tx: PidocTx, messageData: OrdersMessageData) {
    // TODO
  }
}
