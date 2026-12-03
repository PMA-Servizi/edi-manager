import { Injectable } from '@nestjs/common';
import { FlowsQueue } from './flows.queue.js';
import { Job } from 'bullmq';
import type {
  CreateFlowDto,
  Flow,
  FlowJob,
  PartialFlow,
  UpdateFlowDto,
} from './flows.types.js';
import { FlowsMapper } from './flows.mapper.js';
import { FlowsRepository } from './flows.repository.js';
import { RunsService } from '../runs/runs.service.js';
import {
  DbUniqueConflictError,
  DuplicatedEntityError,
  EntityNotFoundError,
  FlowExecutionError,
} from '@/shared/errors.js';
import { RunnersService } from '../runners/runners.service.js';

// TODO: add socket messages for FE
// TODO: add SMTP server and email for most important errors

@Injectable()
export class FlowsService {
  constructor(
    private readonly flowsQueue: FlowsQueue,
    private readonly flowsMapper: FlowsMapper,
    private readonly flowsRepository: FlowsRepository,
    private readonly runsService: RunsService,
    private readonly runnersService: RunnersService,
  ) {}

  async stopAllFlows() {
    await this.flowsQueue.stopAllJobs();
  }

  async startAllFlows() {
    const flows = await this.flowsRepository.getFlows();
    for (const flow of flows) {
      const flowIsImplemented =
        await this.runnersService.checkFlowImplementation(flow);
      if (!flow.enabled) continue;
      if (!flowIsImplemented && flow.enabled) {
        await this.toggleFlow(flow.id);
        continue;
      }
      await this.startFlow(flow);
    }
  }

  async startFlow(flow: Flow) {
    await this.flowsQueue.upsertJob({
      delay: flow.interval * 1000,
      flow,
    });
  }

  async stopFlow(flow: Flow) {
    await this.flowsQueue.stopFlowJob(flow);
  }

  async runFlowJob(flowJob: Job<Flow>) {
    const run = await this.runsService.createRun({
      flowId: flowJob.data.id,
    });

    const flowErrors: FlowExecutionError[] = [];
    try {
      await this.runnersService.runFlow(flowJob.data, run.id);

      await this.flowsRepository.setFlowLastRun(flowJob.data, run.id);
    } catch (err) {
      if (err instanceof FlowExecutionError) {
        flowErrors.push(err);
      } else
        flowErrors.push(
          new FlowExecutionError(
            `Errore durante l'esecuzione del flow ${flowJob.data.id}`,
          ),
        );
    }

    if (flowErrors.length) {
      await this.runsService.updateRun(run.id, {
        status: 'fail',
        errorMessages: flowErrors.map((error) => error.message),
      });
      await this.flowsRepository.setFlowLastRun(flowJob.data, run.id);
    } else await this.runsService.updateRun(run.id, { status: 'success' });
  }

  async getFlows(): Promise<Flow[]> {
    return await this.flowsRepository.getFlows();
  }

  async createFlow(body: CreateFlowDto): Promise<PartialFlow> {
    try {
      return await this.flowsRepository.createFlow(body);
    } catch (err) {
      if (err instanceof DbUniqueConflictError) {
        throw new DuplicatedEntityError({
          resource: 'FLOWS',
          message: `Flusso duplicato: ${err.fields.join(', ')} non è unico`,
          context: err.fields,
        });
      }
      throw err;
    }
  }

  async updateFlow(id: string, body: UpdateFlowDto): Promise<PartialFlow> {
    try {
      const updatedFlow = await this.flowsRepository.updateFlow(id, body);
      if (!updatedFlow)
        throw new EntityNotFoundError({
          resource: 'FLOWS',
          message: `Flusso non trovato con id ${id}`,
        });

      return updatedFlow;
    } catch (err) {
      if (err instanceof DbUniqueConflictError) {
        throw new DuplicatedEntityError({
          resource: 'FLOWS',
          message: `Flusso duplicato: ${err.fields.join(', ')} non è unico`,
          context: err.fields,
        });
      }
      throw err;
    }
  }

  async toggleFlow(id: string): Promise<Flow> {
    const flow = await this.flowsRepository.toggleFlow(id);
    if (!flow)
      throw new EntityNotFoundError({
        resource: 'FLOWS',
        message: `Flusso non trovato con id ${id}`,
      });

    const flowIsImplemented =
      await this.runnersService.checkFlowImplementation(flow);

    if (flow.enabled && flowIsImplemented) await this.startFlow(flow);
    else await this.stopFlow(flow);

    return flow;
  }

  async getFlowJobs(): Promise<FlowJob[]> {
    const runningJobs = await this.flowsQueue.getRunningJobs();
    const queuedJobs = await this.flowsQueue.getQueuedJobs();
    const scheduledJobs = await this.flowsQueue.getScheduledJobs();

    const flows: FlowJob[] = [
      ...runningJobs.map((job) => {
        return this.flowsMapper.formatFlowJob('running', job);
      }),
      ...queuedJobs.map((job) => {
        return this.flowsMapper.formatFlowJob('queued', job);
      }),
      ...scheduledJobs.map((job) => {
        return this.flowsMapper.formatFlowJob('scheduled', job);
      }),
    ];

    return flows;
  }
}
