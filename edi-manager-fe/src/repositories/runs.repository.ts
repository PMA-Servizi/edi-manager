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
}

export const runsRepository = new RunsRepository()
