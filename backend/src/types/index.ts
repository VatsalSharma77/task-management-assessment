export interface User {
  id: number
  name: string
  email: string
  password: string
  created_at: Date
}

export interface Task {
  id: number
  user_id: number
  title: string
  description?: string
  status: 'pending' | 'in_progress' | 'completed'
  completed: boolean
  created_at: Date
  updated_at: Date
}

export interface JwtPayload {
  userId: number
  email: string
}

declare global {
  namespace Express {
    interface Request {
      user?: JwtPayload
    }
  }
}