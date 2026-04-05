import api from './axios'
import { AuthResponse, TaskFormData, TasksResponse, Task } from '@/types'

export const registerUser = async (data: {
  name: string
  email: string
  password: string
}): Promise<AuthResponse> => {
  const response = await api.post('/auth/register', data)
  return response.data
}

export const loginUser = async (data: {
  email: string
  password: string
}): Promise<AuthResponse> => {
  const response = await api.post('/auth/login', data)
  return response.data
}

export const logoutUser = async (refreshToken: string): Promise<void> => {
  await api.post('/auth/logout', { refreshToken })
}

export const getTasks = async (params: {
  page?: number
  limit?: number
  status?: string
  search?: string
}): Promise<TasksResponse> => {
  const response = await api.get('/tasks', { params })
  return response.data
}

export const getTaskById = async (id: number): Promise<Task> => {
  const response = await api.get(`/tasks/${id}`)
  return response.data.task
}

export const createTask = async (data: TaskFormData): Promise<Task> => {
  const response = await api.post('/tasks', data)
  return response.data.task
}

export const updateTask = async (id: number, data: Partial<TaskFormData>): Promise<Task> => {
  const response = await api.patch(`/tasks/${id}`, data)
  return response.data.task
}

export const deleteTask = async (id: number): Promise<void> => {
  await api.delete(`/tasks/${id}`)
}

export const toggleTask = async (id: number): Promise<Task> => {
  const response = await api.patch(`/tasks/${id}/toggle`)
  return response.data.task
}