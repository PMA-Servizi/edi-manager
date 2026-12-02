import { Injectable } from '@nestjs/common';
import type { CreateFlowDto, Flow, UpdateFlowDto } from './flows.types.js';
import { db } from '@/prisma/db.js';
import { DbUniqueConflictError, EntityNotFoundError } from '@/shared/errors.js';
import {
  isDuplicatedDbError,
  isPostgresDbError,
  parseDuplicatedDbErrorDetail,
} from '@/utils/errors.utils.js';

@Injectable()
export class FlowsRepository {
  async getFlows(): Promise<Flow[]> {
    const flows = await db.orm.public.Flows.include('company')
      .include('customers')
      .include('lastRun', (lastRun) =>
        lastRun.select(
          'id',
          'createdAt',
          'updatedAt',
          'status',
          'errorMessages',
        ),
      )
      .all();
    return flows.map((flow) => {
      if (flow.lastRunId && !flow.lastRun)
        throw new EntityNotFoundError({
          resource: 'RUNS',
          message: `Ultima esecuzione con id ${flow.lastRunId} non trovata per il flow con id ${flow.id}`,
        });
      return flow;
    });
  }

  async createFlow(body: CreateFlowDto): Promise<Flow> {
    try {
      return await db.orm.public.Flows.include('company')
        .include('lastRun')
        .include('customers')
        .create({
          ...body,
          customers: (customer) =>
            customer.connect(body.customerIds.map((id) => ({ id }))),
        });
    } catch (err) {
      if (isPostgresDbError(err) && isDuplicatedDbError(err)) {
        throw new DbUniqueConflictError(
          parseDuplicatedDbErrorDetail(err.detail),
        );
      }
      throw err;
    }
  }

  async updateFlow(id: string, body: UpdateFlowDto): Promise<Flow | null> {
    try {
      const { customerIds, ...flow } = body;
      return await db.transaction(async (tx) => {
        if (customerIds) {
          await tx.orm.public.FlowCustomers.where({ flowId: id }).deleteAll();
          return await tx.orm.public.Flows.include('company')
            .include('customers')
            .include('lastRun')
            .where({ id })
            .update({
              ...flow,
              customers: (customer) =>
                customer.connect(customerIds.map((id) => ({ id }))),
            });
        } else {
          return await tx.orm.public.Flows.include('company')
            .include('customers')
            .include('lastRun')
            .where({ id })
            .update(flow);
        }
      });
    } catch (err) {
      if (isPostgresDbError(err) && isDuplicatedDbError(err)) {
        throw new DbUniqueConflictError(
          parseDuplicatedDbErrorDetail(err.detail),
        );
      }
      throw err;
    }
  }

  async toggleFlow(id: string): Promise<Flow | null> {
    const targetFlow = await db.orm.public.Flows.where({ id }).first();
    if (!targetFlow) return null;
    return await db.orm.public.Flows.where({ id })
      .include('company')
      .include('customers')
      .include('lastRun')
      .update({ enabled: !targetFlow.enabled });
  }

  async setFlowLastRun(flow: Flow, runId: string) {
    await db.orm.public.Flows.where({ id: flow.id }).update({
      lastRunId: runId,
    });
  }
}
