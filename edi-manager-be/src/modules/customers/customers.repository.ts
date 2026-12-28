import { Injectable } from '@nestjs/common';
import type {
  CreateCustomerDto,
  Customer,
  UpdateCustomerDto,
} from './customers.types.js';
import { db } from '@/prisma/db.js';
import { DbUniqueConflictError } from '@/shared/errors.js';
import {
  isDuplicatedDbError,
  isPostgresDbError,
  parseDuplicatedDbErrorDetail,
} from '@/utils/errors.utils.js';

@Injectable()
export class CustomersRepository {
  async getCustomers(): Promise<Customer[]> {
    return await db.orm.public.Customers.all();
  }

  async getCustomerByEdiCode(ediCode: string): Promise<Customer | null> {
    return await db.orm.public.Customers.where({ gln: ediCode }).first();
  }

  async createCustomer(body: CreateCustomerDto): Promise<Customer> {
    try {
      return await db.orm.public.Customers.create(body);
    } catch (err) {
      if (isPostgresDbError(err) && isDuplicatedDbError(err)) {
        throw new DbUniqueConflictError(
          parseDuplicatedDbErrorDetail(err.detail),
        );
      }
      throw err;
    }
  }

  async updateCustomer(
    id: string,
    body: UpdateCustomerDto,
  ): Promise<Customer | null> {
    try {
      return await db.orm.public.Customers.where({
        id,
      }).update(body);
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
