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
import {
  CreatePidocOdvBody,
  PiOdv,
  PiOdvRow,
} from '@/modules/pidoc/pidocOdv/pidocOdv.types.js';
import { Flow } from '@/modules/flows/flows.types.js';
import { PartialFile } from '@/modules/files/files.types.js';
import { toItalianDate } from '@/utils/dates.utils.js';
import { SapService } from '@/modules/pidoc/sap/sap.service.js';

@Injectable()
export class OrdersWriter implements Writer {
  constructor(
    private readonly dbUtilsSerivce: DbUtilsService,
    private readonly companiesService: CompaniesService,
    private readonly customersService: CustomersService,
    private readonly pidocOdvService: PidocOdvService,
    private readonly sapService: SapService,
  ) {}

  async writeMessageData(
    messageData: OrdersMessageData,
    flow: Flow,
    file: PartialFile,
  ): Promise<void> {
    const { sender, receiver } = await this.validateMessage(messageData, flow);

    await this.dbUtilsSerivce.runPidocTransaction(async (tx) => {
      const pidocOrder = await this.insertPiOdv(
        tx,
        messageData,
        receiver,
        file,
      );
      await this.insertPiOdvTesti(tx, messageData, pidocOrder);
      await this.insertPiOdvPartner(tx, pidocOrder, sender);
      for (const [
        articleIndex,
        article,
      ] of messageData.messageLines.entries()) {
        const position = articleIndex + 1;

        const pidocOrderRow = await this.insertPiOdvRow(
          tx,
          article,
          position,
          receiver,
          pidocOrder,
        );
        await this.insertPiOdvRowScadd(tx, article, position, pidocOrderRow);
        await this.insertPiOdvRowTesti(tx, article, position, pidocOrderRow);
      }
    });
  }

  async validateMessage(
    messageData: OrdersMessageData,
    flow: Flow,
  ): Promise<{ sender: Customer; receiver: Company }> {
    const receiver = await this.companiesService.getCompanyByEdiCode(
      messageData.beginMessage.receiverEdiCode,
    );
    if (!receiver)
      throw new MessageSkipError(
        `Azienda con codice EDI ${messageData.beginMessage.receiverEdiCode} non trovata`,
      );
    if (receiver.id !== flow.company.id)
      throw new MessageSkipError(
        `Azienda con codice EDI ${receiver.id} non è l'azienda indicata nel flusso (trovato ${flow.company.id})`,
      );

    // TODO: capire se usare buyer code (impostazione sul cliente) - messageDate.buyer.ediCode
    // TODO: capire se si può usare SEMPRE il buyer code
    const sender = await this.customersService.getCustomerByEdiCode(
      messageData.beginMessage.senderEdiCode,
    );
    if (!sender)
      throw new MessageSkipError(
        `Cliente con codice EDI ${messageData.beginMessage.senderEdiCode} non trovato`,
      );
    if (
      !(await this.sapService.glnIsUniqueInSapClienti(
        messageData.beginMessage.senderEdiCode,
      ))
    )
      throw new MessageSkipError(
        `Cliente con codice EDI ${messageData.beginMessage.senderEdiCode} non trovato o non unico su sap_clienti`,
      );

    if (
      !flow.customers
        .map((customer) => customer.gln)
        .includes(messageData.beginMessage.senderEdiCode)
    )
      throw new MessageSkipError(
        `Cliente con codice EDI ${messageData.beginMessage.senderEdiCode} non attivo per il flusso con id ${flow.id}`,
      );
    return { receiver, sender };
  }
  async insertPiOdv(
    tx: PidocTx,
    messageData: OrdersMessageData,
    receiver: Company,
    file: PartialFile,
  ): Promise<PiOdv> {
    // TODO:
    // verificare se receiver.ediCode va transcodato (capire a quali entità si riferiscono i transcode)
    // verificare se buyer.ediCode va transcodato (capire a quali entità si riferiscono i transcode)
    // verificare se per leroymerlin è fondamentale togliere IT dal nome del file edi
    // verificare se flag 3 per nuovi ordini è corretto se viene ignorato. Non basta non fare la run? Perchè creare l'ordine comunque?

    const deliveryDate =
      messageData.deliveryDate.secondaryDeliveryDateType === '063' &&
      messageData.deliveryDate.secondaryDeliveryDate
        ? messageData.deliveryDate.secondaryDeliveryDate
        : messageData.deliveryDate.deliveryDate;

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
      commercialOrganization: receiver.commercialOrganization,
      distributionChannel: receiver.distributionChannel,
      commoditySector: receiver.commoditySector,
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
    return await this.pidocOdvService.createPidocOdv(body, tx);
  }
  async insertPiOdvTesti(
    tx: PidocTx,
    messageData: OrdersMessageData,
    pidocOrder: PiOdv,
  ) {
    const notes = messageData.messageLines
      .map((line) => line?.notes?.notes)
      .join('');
    if (notes)
      await this.pidocOdvService.createPidocOdvTesti(
        {
          orderNumber: pidocOrder.idOdv,
          noteType: 'ZT10',
          note: notes,
        },
        tx,
      );

    const deliveryType =
      messageData.deliveryDate.secondaryDeliveryDateType === '063'
        ? messageData.deliveryDate.secondaryDeliveryDateType
        : messageData.deliveryDate.deliveryDateType;

    let deliveryNote: string;
    switch (deliveryType) {
      case '063':
        deliveryNote = `C. dal: ${toItalianDate(messageData.deliveryDate.deliveryDate)} al: ${messageData.deliveryDate.secondaryDeliveryDate ? toItalianDate(messageData.deliveryDate.secondaryDeliveryDate) : '---'}`;
        break;
      case '002':
        deliveryNote = `Data cons. richiesta: ${toItalianDate(messageData.deliveryDate.deliveryDate)}`;
        break;
      case '064':
        deliveryNote = `Non cons. prima di: ${toItalianDate(messageData.deliveryDate.deliveryDate)}`;
        break;
      case '069':
        deliveryNote = `Cons. tassativa il: ${toItalianDate(messageData.deliveryDate.deliveryDate)}`;
        break;
    }
    await this.pidocOdvService.createPidocOdvTesti(
      {
        orderNumber: pidocOrder.idOdv,
        noteType: 'Y001',
        note: deliveryNote,
      },
      tx,
    );

    // TODO: leroy vuole doppie note (con stringhe diverse, è corretto?). Come fare? Impostazione in customer?
  }
  async insertPiOdvPartner(tx: PidocTx, pidocOrder: PiOdv, sender: Customer) {
    await this.pidocOdvService.createPidocOdvPartner(
      {
        orderNumber: pidocOrder.idOdv,
        partnerType: 'AG',
        customerNumber: sender.sapCustomerCode,
      },
      tx,
    );
    await this.pidocOdvService.createPidocOdvPartner(
      {
        orderNumber: pidocOrder.idOdv,
        partnerType: 'WE',
        customerNumber: sender.sapCustomerCode,
      },
      tx,
    );
  }
  async insertPiOdvRow(
    tx: PidocTx,
    article: OrdersMessageData['messageLines'][number],
    position: number,
    receiver: Company,
    pidocOrder: PiOdv,
  ): Promise<PiOdvRow> {
    // TODO: aggiungere config su cliente per valutare se si cerca per ean forzatamente
    const searchWithEan = false;

    let articleCode: string | undefined = undefined;
    let articleEan: string | undefined = undefined;
    let articleDescription: string | undefined = undefined;
    if (searchWithEan) {
      if (article.consumerUnitEan) {
        const sapMateriali = await this.sapService.searchForSapMaterialiWithEan(
          article.consumerUnitEan,
          tx,
        );
        if (sapMateriali.length > 1)
          throw new MessageSkipError(
            `Articolo non valido: ean ${article.consumerUnitEan} trovato su più sap_materiali`,
          );
        if (sapMateriali.length === 0)
          articleDescription = `Ean non trovato: ${article.consumerUnitEan}`;
        else {
          articleEan = sapMateriali[0].sapMaterialiEans[0].ean11;
          articleCode = sapMateriali[0].matnr;
        }
      } else
        throw new MessageSkipError(
          `Articolo non rinosciuto: ricerca per ean e ean mancante. Id ${article.supplierItemCode}`,
        );
    } else {
      // TODO: capire transcodifica codice articolo. divisione + cliente + matnr chiavi per trancodifica
      articleCode = article.supplierItemCode;
    }

    if (!articleCode)
      throw new MessageSkipError(
        `Codice materiale non trovato (posiz ${position})`,
      );
    if (!(await this.sapService.getSapMateriale(articleCode, tx))) {
      throw new MessageSkipError(
        `Materiale ${articleCode} non esistente su SAP`,
      );
    }

    const sapBoms = await this.sapService.searchSapBom(
      receiver.division,
      articleCode,
      tx,
    );
    const discountFlag = sapBoms.some((bom) => bom.stlan === '5')
      ? 'ZK38'
      : 'Z038';

    return await this.pidocOdvService.createPidocOdvRow(
      {
        position,
        discountFlag: article.unitPrice === 0 ? discountFlag : '',
        articleCode,
        articleDescription,
        articleEan,
        division: receiver.division,
        articleQuantity: article.orderedQuantity,
        orderNumber: pidocOrder.idOdv,
      },
      tx,
    );
  }
  async insertPiOdvRowScadd(
    tx: PidocTx,
    article: OrdersMessageData['messageLines'][number],
    position: number,
    pidocOrderRow: PiOdvRow,
  ) {
    if (article.unitPrice <= 0) return;

    // TODO: add check per prezzo siae (config su cliente + chiamata API) - vedi righe 678 e 604
    const priceCondition = pidocOrderRow.idtnr002 ? 'EDI1' : 'ZP08';
    await this.pidocOdvService.createPidocOdvRowScadd(
      {
        position,
        orderNumber: pidocOrderRow.fkOdv,
        unitPrice: article.unitPrice,
        priceCondition,
      },
      tx,
    );
  }
  async insertPiOdvRowTesti(
    tx: PidocTx,
    article: OrdersMessageData['messageLines'][number],
    position: number,
    pidocOrderRow: PiOdvRow,
  ) {
    // TODO: add check per prezzo siae (config su cliente + chiamata API) - vedi righe 688 e 604
    let note = article.discounts?.length
      ? `Prz. EDI: ${article.discounts[0].basePrice} EUR - ${article.discounts.map((discount) => `(${discount.adjustmentType}) ${discount.description} ${discount.percentage}%`).join(' - ')}`
      : `Prz. EDI: ${article.unitPrice} EUR`;

    note = note.replace('SC. PAGAMENTO CASSA', 'S.Cassa');
    note = note.replace('sconto in percentuale', 'S.Cassa');
    note = note.replace('SP. TRAPORTO', 'A.Trasp');
    note = note.replace('trasporto con cassa senza omaggi %', 'A.Trasp');

    await this.pidocOdvService.createPidocOdvRowTesti(
      { orderNumber: pidocOrderRow.fkOdv, position, note },
      tx,
    );
  }
}
