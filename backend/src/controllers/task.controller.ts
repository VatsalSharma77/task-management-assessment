import { Request, Response } from 'express'
import pool from '../lib/db'

export const getTasks = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = req.user?.userId
    const { status, search, page = '1', limit = '10' } = req.query

    const pageNum = parseInt(page as string)
    const limitNum = parseInt(limit as string)
    const offset = (pageNum - 1) * limitNum

    const result = await pool.query(
      `SELECT * FROM tasks
       WHERE user_id = $1
       AND ($2::text IS NULL OR status = $2)
       AND ($3::text IS NULL OR title ILIKE $3)
       ORDER BY created_at DESC
       LIMIT $4 OFFSET $5`,
      [userId, status || null, search ? `%${search}%` : null, limitNum, offset]
    )

    const countResult = await pool.query(
      `SELECT COUNT(*) FROM tasks
       WHERE user_id = $1
       AND ($2::text IS NULL OR status = $2)
       AND ($3::text IS NULL OR title ILIKE $3)`,
      [userId, status || null, search ? `%${search}%` : null]
    )

    const total = parseInt(countResult.rows[0].count)

    res.status(200).json({
      tasks: result.rows,
      pagination: {
        total,
        page: pageNum,
        limit: limitNum,
        totalPages: Math.ceil(total / limitNum)
      }
    })

  } catch (error) {
    console.error('Get tasks error:', error)
    res.status(500).json({ message: 'Internal server error' })
  }
}

export const getTaskById = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = req.user?.userId
    const { id } = req.params

    const result = await pool.query(
      'SELECT * FROM tasks WHERE id = $1 AND user_id = $2',
      [id, userId]
    )

    if (result.rows.length === 0) {
      res.status(404).json({ message: 'Task not found' })
      return
    }

    res.status(200).json({ task: result.rows[0] })

  } catch (error) {
    console.error('Get task error:', error)
    res.status(500).json({ message: 'Internal server error' })
  }
}

export const createTask = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = req.user?.userId
    const { title, description, status } = req.body

    const result = await pool.query(
      `INSERT INTO tasks (user_id, title, description, status)
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [userId, title, description || null, status || 'pending']
    )

    res.status(201).json({
      message: 'Task created successfully',
      task: result.rows[0]
    })

  } catch (error) {
    console.error('Create task error:', error)
    res.status(500).json({ message: 'Internal server error' })
  }
}

export const updateTask = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = req.user?.userId
    const { id } = req.params
    const { title, description, status } = req.body

    const existing = await pool.query(
      'SELECT * FROM tasks WHERE id = $1 AND user_id = $2',
      [id, userId]
    )

    if (existing.rows.length === 0) {
      res.status(404).json({ message: 'Task not found' })
      return
    }

    const task = existing.rows[0]

    const result = await pool.query(
      `UPDATE tasks SET
        title = $1,
        description = $2,
        status = $3,
        updated_at = NOW()
       WHERE id = $4 AND user_id = $5
       RETURNING *`,
      [
        title || task.title,
        description !== undefined ? description : task.description,
        status || task.status,
        id,
        userId
      ]
    )

    res.status(200).json({
      message: 'Task updated successfully',
      task: result.rows[0]
    })

  } catch (error) {
    console.error('Update task error:', error)
    res.status(500).json({ message: 'Internal server error' })
  }
}

export const deleteTask = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = req.user?.userId
    const { id } = req.params

    const result = await pool.query(
      'DELETE FROM tasks WHERE id = $1 AND user_id = $2 RETURNING *',
      [id, userId]
    )

    if (result.rows.length === 0) {
      res.status(404).json({ message: 'Task not found' })
      return
    }

    res.status(200).json({ message: 'Task deleted successfully' })

  } catch (error) {
    console.error('Delete task error:', error)
    res.status(500).json({ message: 'Internal server error' })
  }
}

export const toggleTask = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = req.user?.userId
    const { id } = req.params

    const existing = await pool.query(
      'SELECT * FROM tasks WHERE id = $1 AND user_id = $2',
      [id, userId]
    )

    if (existing.rows.length === 0) {
      res.status(404).json({ message: 'Task not found' })
      return
    }

    const task = existing.rows[0]

    const newCompleted = !task.completed
    const newStatus = newCompleted ? 'completed' : 'pending'

    const result = await pool.query(
      `UPDATE tasks SET
        completed = $1,
        status = $2,
        updated_at = NOW()
       WHERE id = $3 AND user_id = $4
       RETURNING *`,
      [newCompleted, newStatus, id, userId]
    )

    res.status(200).json({
      message: 'Task toggled successfully',
      task: result.rows[0]
    })

  } catch (error) {
    console.error('Toggle task error:', error)
    res.status(500).json({ message: 'Internal server error' })
  }
}