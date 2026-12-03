import { Injectable } from '@nestjs/common';
import { CreateLineBody, Line } from './lines.types.js';
import { db } from '@/prisma/db.js';

// TODO: rimuovere tutte le FK dalle responses?
// TODO: aggiungere partial per tutte le entità e restituire quello nelle create/update?

@Injectable()
export class LinesRepository {
  async createLines(lines: CreateLineBody[]): Promise<Line[]> {
    return await db.orm.public.Lines.select(
      'id',
      'createdAt',
      'content',
      'position',
    ).createAll(lines);
  }
}
