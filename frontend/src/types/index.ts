export interface User {
  id: number
  name: string
  email: string
}

export interface Task {
  id: number
  user_id: number
  title: string
  description?: string
  status: 'pending' | 'in_progress' | 'completed'
  completed: boolean
  created_at: string
  updated_at: string
}

export interface Pagination {
  total: number
  page: number
  limit: number
  totalPages: number
}

export interface TasksResponse {
  tasks: Task[]
  pagination: Pagination
}

export interface AuthResponse {
  message: string
  user: User
  accessToken: string
  refreshToken: string
}

export interface TaskFormData {
  title: string
  description?: string
  status: 'pending' | 'in_progress' | 'completed'
}