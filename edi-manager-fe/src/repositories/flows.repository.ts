import { api } from '@/services/api.service'
import type { FlowDto, PartialFlowDto } from '@/types/flows.types'
import type { CreateFlowDto, FlowJob, UpdateFlowDto } from '@backend/modules/flows/flows.types'

class FlowsRepository {
  async getAll(): Promise<FlowDto[]> {
    const response = await api.get<FlowDto[]>('/flows')
    return response.data
  }

  async create(body: CreateFlowDto): Promise<PartialFlowDto> {
    const response = await api.post<PartialFlowDto>('/flows', body)
    return response.data
  }

  async update(id: string, body: UpdateFlowDto): Promise<PartialFlowDto> {
    const response = await api.patch<PartialFlowDto>(`/flows/${id}`, body)
    return response.data
  }

  async toggle(id: string): Promise<FlowDto> {
    const response = await api.post<FlowDto>(`/flows/${id}/toggle`)
    return response.data
  }

  async getAllJobs(): Promise<FlowJob[]> {
    const response = await api.get<FlowJob[]>('/flows/jobs')
    return response.data
  }
}
export const flowsRepository = new FlowsRepository()
