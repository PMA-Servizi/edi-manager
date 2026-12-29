import { Message } from '@/modules/messages/messages.types.js';
import { OrdersMessageData } from '../../../config/records/orders/orders.types.js';
import { LINES_IDENTIFIERS } from '@/modules/lines/lines.constants.js';
import { MessageParsingError } from '@/shared/errors.js';
import { LineReader } from '@/helpers/LineReader.js';
import { Injectable } from '@nestjs/common';
import { Parser } from '../parsers.types.js';
import { SharedParser } from './SharedParser.js';
import { PARSERS_CONFIG } from '../parsers.config.js';

@Injectable()
export class OrdersParser implements Parser {
  constructor(private readonly sharedParser: SharedParser) {}

  async parseMessage(message: Message): Promise<OrdersMessageData> {
    const configs = PARSERS_CONFIG.ORDERS;
    if (!configs)
      throw new MessageParsingError(
        `Messaggio ${message.id} invalido: configurazioni per ORDERS mancanti`,
      );

    const linesData = this.sharedParser.parseLines(message.lines, 'ORDERS');
    const lineReader = new LineReader<'ORDERS'>(linesData);

    const beginMessage = lineReader.getLinesDataItem({
      identifier: LINES_IDENTIFIERS.BEGIN_MESSAGE,
      errorOnNotFound: new MessageParsingError(
        `Messaggio ${message.id} invalido: BGM mancante`,
      ),
    });
    const record = lineReader.getLinesDataItem({
      identifier: LINES_IDENTIFIERS.FACULTATIVE_RECORD_INFORMATION,
    });
    const contractReferences = lineReader.getLinesDataArray({
      identifier: LINES_IDENTIFIERS.CONTRACT_REFERENCE_INFORMATION,
    });
    const provider = lineReader.getLinesDataGroup({
      identifier: LINES_IDENTIFIERS.PROVIDER_INFORMATION,
      children: {
        contacts: {
          identifier: LINES_IDENTIFIERS.CONTACT_INFORMATION,
          multiple: true,
        },
      },
      errorOnNotFound: new MessageParsingError(
        `Messaggio ${message.id} invalido: NAS mancante`,
      ),
    });
    const buyer = lineReader.getLinesDataGroup({
      identifier: LINES_IDENTIFIERS.BUYER_INFORMATION,
      children: {
        contacts: {
          identifier: LINES_IDENTIFIERS.CONTACT_INFORMATION,
          multiple: true,
        },
      },
      errorOnNotFound: new MessageParsingError(
        `Messaggio ${message.id} invalido: NAB mancante`,
      ),
    });
    const receiver = lineReader.getLinesDataGroup({
      identifier: LINES_IDENTIFIERS.RECEIVER_INFORMATION,
      children: {
        contacts: {
          identifier: LINES_IDENTIFIERS.CONTACT_INFORMATION,
          multiple: true,
        },
      },
      errorOnNotFound: new MessageParsingError(
        `Messaggio ${message.id} invalido: NAD mancante`,
      ),
    });
    const holder = lineReader.getLinesDataItem({
      identifier: LINES_IDENTIFIERS.HOLDER_INFORMATION,
    });
    const intermediateCollectionPoint = lineReader.getLinesDataItem({
      identifier: LINES_IDENTIFIERS.INTERMEDIATE_COLLECTION_POINT_INFORMATION,
    });
    const deliveryWarehouse = lineReader.getLinesDataItem({
      identifier: LINES_IDENTIFIERS.DELIVERY_WAREHOUSE_INFORMATION,
    });
    const deliveryDate = lineReader.getLinesDataItem({
      identifier: LINES_IDENTIFIERS.DELIVERY_DATE_INFORMATION,
      errorOnNotFound: new MessageParsingError(
        `Messaggio ${message.id} invalido: DTM mancante`,
      ),
    });
    const headerNotes = lineReader.getLinesDataArray({
      identifier: LINES_IDENTIFIERS.HEADER_NOTES,
    });
    const payments = lineReader.getLinesDataArray({
      identifier: LINES_IDENTIFIERS.PAYMENT_INFORMATION,
    });
    const deliveryConditions = lineReader.getLinesDataArray({
      identifier: LINES_IDENTIFIERS.DELIVERY_CONDITIONS,
    });

    const messageLines = lineReader.getLinesDataGroupArray({
      identifier: LINES_IDENTIFIERS.LINE_INFORMATION,
      errorOnEmpty: new MessageParsingError(
        `Messaggio ${message.id} invalido: LIN mancanti`,
      ),
      children: {
        measures: {
          multiple: true,
          identifier: LINES_IDENTIFIERS.MEASURE_INFORMATION,
          stopOn: [LINES_IDENTIFIERS.LINE_INFORMATION],
        },
        packagings: {
          multiple: true,
          identifier: LINES_IDENTIFIERS.PACKAGING_INFORMATION,
          stopOn: [LINES_IDENTIFIERS.LINE_INFORMATION],
        },
        deliveryDates: {
          multiple: true,
          identifier: LINES_IDENTIFIERS.LINE_DELIVERY_DATE_INFORMATION,
          stopOn: [LINES_IDENTIFIERS.LINE_INFORMATION],
        },
        discounts: {
          multiple: true,
          identifier: LINES_IDENTIFIERS.DISCOUNT_INFORMATION,
          stopOn: [LINES_IDENTIFIERS.LINE_INFORMATION],
        },
        notes: {
          multiple: false,
          identifier: LINES_IDENTIFIERS.LINE_NOTES,
          stopOn: [LINES_IDENTIFIERS.LINE_INFORMATION],
        },
        deliveryPoints: {
          multiple: true,
          identifier: LINES_IDENTIFIERS.FINAL_DELIVERY_POINT_INFORMATION,
          stopOn: [
            LINES_IDENTIFIERS.LINE_INFORMATION,
            LINES_IDENTIFIERS.AMOUNT_INFORMATION,
          ],
          children: {
            deliveryDates: {
              multiple: true,
              identifier:
                LINES_IDENTIFIERS.LINE_DELIVERY_POINT_DATE_INFORMATION,
            },
          },
        },
      },
    });

    const amount = lineReader.getLinesDataItem({
      identifier: LINES_IDENTIFIERS.AMOUNT_INFORMATION,
    });
    const summary = lineReader.getLinesDataItem({
      identifier: LINES_IDENTIFIERS.SUMMARY_INFORMATION,
    });

    return {
      beginMessage,
      record,
      contractReferences,
      provider,
      buyer,
      receiver,
      holder,
      intermediateCollectionPoint,
      deliveryWarehouse,
      deliveryDate,
      headerNotes,
      payments,
      deliveryConditions,
      messageLines,
      amount,
      summary,
    };
  }
}
