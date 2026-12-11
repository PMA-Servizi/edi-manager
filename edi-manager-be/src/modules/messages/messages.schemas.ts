import z from 'zod';

export const UpdateMessageContentSchema = z.object({
  lines: z.array(
    z.object({
      id: z.string().uuid(),
      content: z.string().min(1, 'La linea non può non avere contenuto'),
    }),
  ),
});
