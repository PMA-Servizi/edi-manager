import { Injectable } from '@nestjs/common';
import { OrdersMessageData } from '@/modules/parsers/factory/orders/orders.types.js';
import { PidocOdvService } from '@/modules/pidoc/pidocOdv/pidocOdv.service.js';
import { Writer } from '../writers.types.js';
import { CompaniesService } from '@/modules/companies/companies.service.js';
import { MessageSkipError } from '@/shared/errors.js';
import { CustomersService } from '@/modules/customers/customers.service.js';
import { PartialFlow } from '@/modules/flows/flows.types.js';
import { FlowsService } from '@/modules/flows/flows.service.js';
import { Company } from '@/modules/companies/companies.types.js';
import { Customer } from '@/modules/customers/customers.types.js';
import { DbUtilsService } from '@/modules/dbUtils/dbUtils.service.js';
import { PidocTx } from '@/prisma-pidoc/pidocDb.js';
import { CreatePidocOdvBody } from '@/modules/pidoc/pidocOdv/pidocOdv.types.js';

@Injectable()
export class OrdersWriter implements Writer {
  constructor(
    private readonly dbUtilsSerivce: DbUtilsService,
    private readonly companiesService: CompaniesService,
    private readonly customersService: CustomersService,
    private readonly flowsService: FlowsService,
    private readonly pidocOdvService: PidocOdvService,
  ) {}

  async writeMessageData(
    messageData: OrdersMessageData,
    flowId: string,
  ): Promise<void> {
    const { sender, receiver } = await this.validateMessage(
      messageData,
      flowId,
    );

    await this.dbUtilsSerivce.runPidocTransaction(async (tx) => {
      await this.insertPiOdv(tx);
      await this.insertPiOdvTesti(tx);
      await this.insertPiOdvPartner(tx);
      for (const article of messageData.messageLines) {
        await this.insertPiOdvRow(tx);
        await this.insertPiOdvRowScadd(tx);
        await this.insertPiOdvRowTesti(tx);
      }
    });
  }

  async validateMessage(
    messageData: OrdersMessageData,
    flowId: string,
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

    const flow = await this.flowsService.getFlow(flowId);
    if (!flow) throw new MessageSkipError(`Flow with id ${flowId} not found`);
    if (
      !flow.customers
        .map((customer) => customer.gln)
        .includes(messageData.beginMessage.receiverEdiCode)
    )
      throw new MessageSkipError(
        `Receiver with edi code ${messageData.beginMessage.receiverEdiCode} not active for flow with id ${flowId}`,
      );
    return { receiver, sender };
  }

  async insertPiOdv(tx: PidocTx) {
    // TODO:
    // verificare se receiver.ediCode va transcodato (capire a quali entità si riferiscono i transcode)
    // verificare se buyer.ediCode va transcodato (capire a quali entità si riferiscono i transcode)
    // ... continuare
  }
  async insertPiOdvTesti(tx: PidocTx) {
    // TODO
  }
  async insertPiOdvPartner(tx: PidocTx) {
    // TODO
  }
  async insertPiOdvRow(tx: PidocTx) {
    // TODO
  }
  async insertPiOdvRowScadd(tx: PidocTx) {
    // TODO
  }
  async insertPiOdvRowTesti(tx: PidocTx) {
    // TODO
  }
}
