import { api } from '@/services/api.service'
import type {
  CreateCustomerDto,
  Customer,
  UpdateCustomerDto,
} from '@backend/modules/customers/customers.types'

class CustomersRepository {
  async getAll(): Promise<Customer[]> {
    const response = await api.get<Customer[]>('/customers')
    return response.data
  }

  async create(body: CreateCustomerDto): Promise<Customer> {
    const respose = await api.post<Customer>('/customers', body)
    return respose.data
  }

  async update(id: string, body: UpdateCustomerDto): Promise<Customer> {
    const respose = await api.patch<Customer>(`/customers/${id}`, body)
    return respose.data
  }
}

export const customersRepository = new CustomersRepository()
