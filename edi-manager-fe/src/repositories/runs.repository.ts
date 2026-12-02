import { api } from '@/services/api.service'
import type { RunDtoSerialized } from '@/types/runs.types'

class RunsRepository {
  async getAll(): Promise<RunDtoSerialized[]> {
    const response = await api.get<RunDtoSerialized[]>('/runs')
    return response.data
  }
}

export const runsRepository = new RunsRepository()
