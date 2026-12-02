import { api } from '@/services/api.service'
import type { FlowSerialized } from '@/types/flows.types'
import type { CreateFlowDto, FlowJob, UpdateFlowDto } from '@backend/modules/flows/flows.types'

class FlowsRepository {
  async getAll(): Promise<FlowSerialized[]> {
    const response = await api.get<FlowSerialized[]>('/flows')
    return response.data
  }

  async create(body: CreateFlowDto): Promise<FlowSerialized> {
    const response = await api.post<FlowSerialized>('/flows', body)
    return response.data
  }

  async update(id: string, body: UpdateFlowDto): Promise<FlowSerialized> {
    const response = await api.patch<FlowSerialized>(`/flows/${id}`, body)
    return response.data
  }

  async toggle(id: string): Promise<boolean> {
    const response = await api.post<boolean>(`/flows/${id}/toggle`)
    return response.data
  }

  async getAllJobs(): Promise<FlowJob[]> {
    const response = await api.get<FlowJob[]>('/flows/jobs')
    return response.data
  }
}
export const flowsRepository = new FlowsRepository()
