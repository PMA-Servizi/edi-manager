import z, { ErrorMapCtx, ZodSchema } from 'zod';
import {
  CompleteLineData,
  LineConfig,
  LineDataMap,
  LineFieldConfig,
  LineIdentifier,
} from '../lines/lines.types.js';

export const generateLineFieldSchema = (
  name: string,
  config: LineFieldConfig,
): ZodSchema => {
  let schema: ZodSchema;
  if (config.type.slug === 'STRING' && !!config.type.in) {
    schema = z.enum(config.type.in, {
      message: `Il campo ${name} deve essere tra i valori ammessi: ${config.type.in.join(', ')}`,
    });
  } else if (config.type.slug === 'STRING') {
    schema = z
      .string({
        message: `Il campo ${name} è obbligatorio e deve essere una stringa`,
      })
      .min(1, `Il campo ${name} è obbligatorio e deve essere una stringa`);
  } else {
    schema = z.number({
      message: `Il campo ${name} è obbligatorio e deve essere un numero`,
    });
  }
  return config.required ? schema : schema.nullable();
};

export const generateLineSchema = (config: LineConfig<any>): ZodSchema => {
  return z
    .string({ message: 'La riga deve essere una stringa' })
    .max(
      config.length,
      `La riga non ha la lunghezza corretta. Dovrebbe avere massimo ${config.length} caratteri.`,
    );
};
