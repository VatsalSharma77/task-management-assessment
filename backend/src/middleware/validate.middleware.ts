import { Request, Response, NextFunction } from 'express'

export const validateRegister = (req: Request, res: Response, next: NextFunction): void => {
  const { name, email, password } = req.body

  if (!name || !email || !password) {
    res.status(400).json({ message: 'Name, email and password are required' })
    return
  }

  if (password.length < 6) {
    res.status(400).json({ message: 'Password must be at least 6 characters' })
    return
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    res.status(400).json({ message: 'Invalid email format' })
    return
  }

  next()
}

export const validateLogin = (req: Request, res: Response, next: NextFunction): void => {
  const { email, password } = req.body

  if (!email || !password) {
    res.status(400).json({ message: 'Email and password are required' })
    return
  }

  next()
}

export const validateTask = (req: Request, res: Response, next: NextFunction): void => {
  const { title } = req.body

  if (!title || title.trim() === '') {
    res.status(400).json({ message: 'Task title is required' })
    return
  }

  next()
}