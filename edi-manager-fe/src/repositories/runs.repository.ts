import { api } from '@/services/api.service'
import type { PartialRunDto, RunDto } from '@/types/runs.types'

class RunsRepository {
  async getAll(): Promise<PartialRunDto[]> {
    const response = await api.get<PartialRunDto[]>('/runs')
    return response.data
  }

  async get(runId: string): Promise<RunDto> {
    const response = await api.get<RunDto>(`/runs/${runId}`)
    return response.data
  }

  async retry(runId: string) {
    await api.post(`/runs/${runId}/retry`)
  }
}

export const runsRepository = new RunsRepository()
