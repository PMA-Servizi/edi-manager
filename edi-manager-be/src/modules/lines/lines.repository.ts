import { Injectable } from '@nestjs/common';
import { CreateLineBody, Line, UpdateLineBody } from './lines.types.js';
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
      'updatedAt',
      'status',
      'errorMessages',
    ).createAll(lines);
  }

  async updateLine(id: string, body: UpdateLineBody): Promise<Line | null> {
    return await db.orm.public.Lines.where({ id })
      .select(
        'id',
        'createdAt',
        'content',
        'position',
        'updatedAt',
        'status',
        'errorMessages',
      )
      .update(body);
  }
}
