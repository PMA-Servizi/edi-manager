import z, { ZodSchema } from 'zod';
import {
  BaseLineDataValue,
  LineConfig,
  LineFieldConfig,
  LineIdentifier,
} from '../lines/lines.types.js';

export const generateLineFieldSchema = (
  name: string,
  config: LineFieldConfig,
  value: BaseLineDataValue,
  identifier: LineIdentifier,
): ZodSchema => {
  let schema: ZodSchema;

  switch (config.type.slug) {
    case 'DATE':
      const dateError = `[${identifier}] Il campo ${name} è una data e deve essere una stringa di 8 cifre. Ricevuto ${String(value)}`;
      schema = z.date({ message: dateError });
      break;
    case 'TIME':
      const timeError = `[${identifier}] Il campo ${name} è un orario e deve essere una stringa di 4 cifre con ora e minuti validi. Ricevuto ${String(value)}`;
      schema = z
        .number({ message: timeError })
        .min(0, timeError)
        .max(23 * 60 + 59, timeError);
      break;
    case 'NUMBER':
      const numberError = `[${identifier}] Il campo ${name} è obbligatorio e deve essere un numero. Ricevuto ${String(value)}`;
      schema = z.number({ message: numberError });
      break;
    case 'STRING':
      if (config.type.in) {
        const enumError = `[${identifier}] Il campo ${name} deve essere tra i valori ammessi: ${config.type.in.join(', ')}. Ricevuto ${String(value)}`;
        schema = z.enum(config.type.in, { message: enumError });
      } else {
        const stringError = `[${identifier}] Il campo ${name} deve essere una stringa non vuota. Ricevuto ${String(value)}`;
        schema = z.string({ message: stringError }).min(1, stringError);
      }
      break;
  }

  return config.required ? schema : schema.nullable();
};

export const generateLineSchema = (
  config: LineConfig<any>,
  line: string,
): ZodSchema => {
  return z
    .string({
      message: `[${config.identifier}] La riga deve essere una stringa`,
    })
    .max(
      config.length,
      `[${config.identifier}] La riga è troppo lunga: ${line.length} caratteri. Max: ${config.length} caratteri.`,
    );
  /* TODO: capire se il criterio di lunghezza massima viene rispettato dai clienti
   */
};
