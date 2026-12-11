import { Injectable } from '@nestjs/common';
import { LinesRepository } from './lines.repository.js';
import {
  CreateLineBody,
  CreateLinesBody,
  Line,
  UpdateLineBody,
} from './lines.types.js';

@Injectable()
export class LinesService {
  constructor(private readonly linesRepository: LinesRepository) {}

  async createLines(body: CreateLinesBody): Promise<Line[]> {
    const linesBody: CreateLineBody[] = body.lines.map((line, index) => {
      return {
        messageId: body.messageId,
        content: line,
        position: index + 1,
      };
    });
    return await this.linesRepository.createLines(linesBody);
  }

  async updateLine(lineId: string, body: UpdateLineBody): Promise<Line | null> {
    return await this.linesRepository.updateLine(lineId, body);
  }
}
