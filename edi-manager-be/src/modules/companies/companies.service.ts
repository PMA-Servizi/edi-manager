import { Injectable } from '@nestjs/common';
import type {
  Company,
  CreateCompanyDto,
  UpdateCompanyDto,
} from './companies.types.js';
import { CompaniesRepository } from './companies.repository.js';
import {
  DbUniqueConflictError,
  DuplicatedEntityError,
  EntityNotFoundError,
} from '@/shared/errors.js';

@Injectable()
export class CompaniesService {
  constructor(private readonly companiesRepository: CompaniesRepository) {}

  async getCompanies(): Promise<Company[]> {
    return await this.companiesRepository.getCompanies();
  }

  async getCompanyByEdiCode(ediCode: string): Promise<Company | null> {
    return await this.companiesRepository.getCompanyByEdiCode(ediCode);
  }

  async createCompany(body: CreateCompanyDto): Promise<Company> {
    try {
      return await this.companiesRepository.createCompany(body);
    } catch (err) {
      if (err instanceof DbUniqueConflictError) {
        throw new DuplicatedEntityError({
          resource: 'COMPANIES',
          message: `Azienda duplicata: ${err.fields.join(', ')} non è unico`,
          context: err.fields,
        });
      }
      throw err;
    }
  }

  async updateCompany(id: string, body: UpdateCompanyDto): Promise<Company> {
    try {
      const updatedCompany = await this.companiesRepository.updateCompany(
        id,
        body,
      );
      if (!updatedCompany)
        throw new EntityNotFoundError({
          resource: 'COMPANIES',
          message: `Azienda non trovata con id ${id}`,
        });
      return updatedCompany;
    } catch (err) {
      if (err instanceof DbUniqueConflictError) {
        throw new DuplicatedEntityError({
          resource: 'COMPANIES',
          message: `Azienda duplicata: ${err.fields.join(', ')} non è unico`,
          context: err.fields,
        });
      }
      throw err;
    }
  }
}
