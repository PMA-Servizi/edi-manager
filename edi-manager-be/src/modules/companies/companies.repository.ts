import { db } from '@/prisma/db.js';
import { Injectable } from '@nestjs/common';
import type {
  Company,
  CreateCompanyDto,
  UpdateCompanyDto,
} from './companies.types.js';
import { DbUniqueConflictError } from '@/shared/errors.js';
import {
  isDuplicatedDbError,
  isPostgresDbError,
  parseDuplicatedDbErrorDetail,
} from '@/utils/errors.utils.js';

@Injectable()
export class CompaniesRepository {
  async getCompanies(): Promise<Company[]> {
    return await db.orm.public.Companies.all();
  }

  async getCompanyByEdiCode(ediCode: string): Promise<Company | null> {
    return await db.orm.public.Companies.where({
      ediCompanyCode: ediCode,
    }).first();
  }

  async createCompany(body: CreateCompanyDto): Promise<Company> {
    try {
      return await db.orm.public.Companies.create(body);
    } catch (err) {
      if (isPostgresDbError(err) && isDuplicatedDbError(err)) {
        throw new DbUniqueConflictError(
          parseDuplicatedDbErrorDetail(err.detail),
        );
      }
      throw err;
    }
  }

  async updateCompany(
    id: string,
    body: UpdateCompanyDto,
  ): Promise<Company | null> {
    try {
      return await db.orm.public.Companies.where({ id }).update(body);
    } catch (err) {
      if (isPostgresDbError(err) && isDuplicatedDbError(err)) {
        throw new DbUniqueConflictError(
          parseDuplicatedDbErrorDetail(err.detail),
        );
      }
      throw err;
    }
  }
}
