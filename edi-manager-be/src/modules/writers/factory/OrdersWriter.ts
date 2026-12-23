import { Injectable } from '@nestjs/common';
import { OrdersMessageData } from '@/modules/parsers/factory/orders/orders.types.js';
import { PidocOdvService } from '@/modules/pidoc/pidocOdv/pidocOdv.service.js';
import { Writer } from '../writers.types.js';

@Injectable()
export class OrdersWriter implements Writer {
  constructor(private readonly pidocOdvService: PidocOdvService) {}

  async writeMessageData(messageData: OrdersMessageData): Promise<void> {
    // TODO:
    // verificare che beginMessage.sendererEdiCode esista tra le companies
    // verificare che beginMessage.receiverEdiCode esista tra i clienti
    // verificare che cliente sia abilitato nel flusso
    // verificare se receiver.ediCode va transcodato (capire a quali entità si riferiscono i transcode)
    // verificare se buyer.ediCode va transcodato (capire a quali entità si riferiscono i transcode)
    // ... continuare
  }
}
