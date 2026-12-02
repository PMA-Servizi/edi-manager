import z, { ZodSchema } from 'zod';
import {
  LineConfig,
  LineFieldConfig,
  LineIdentifier,
} from '../lines/lines.types.js';

export const generateLineFieldSchema = (
  name: string,
  config: LineFieldConfig,
  value: string | number | null,
  identifier: LineIdentifier,
): ZodSchema => {
  let schema: ZodSchema;
  if (config.type.slug === 'STRING' && !!config.type.in) {
    schema = z.enum(config.type.in, {
      message: `[${identifier}] Il campo ${name} deve essere tra i valori ammessi: ${config.type.in.join(', ')}. Ricevuto ${value}`,
    });
  } else if (config.type.slug === 'STRING') {
    schema = z
      .string({
        message: `[${identifier}] Il campo ${name} è obbligatorio e deve essere una stringa. Ricevuto ${value}`,
      })
      .min(
        1,
        `[${identifier}] Il campo ${name} è obbligatorio e deve essere una stringa. Ricevuto ${value}`,
      );
  } else {
    schema = z.number({
      message: `[${identifier}] Il campo ${name} è obbligatorio e deve essere un numero. Ricevuto ${value}`,
    });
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
