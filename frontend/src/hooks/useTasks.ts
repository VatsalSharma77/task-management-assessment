'use client'
import { useState, useEffect, useCallback } from 'react'
import { Task, Pagination, TaskFormData } from '@/types'
import { getTasks, createTask, updateTask, deleteTask, toggleTask } from '@/lib/api'
import toast from 'react-hot-toast'

export const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>([])
  const [pagination, setPagination] = useState<Pagination>({
    total: 0, page: 1, limit: 10, totalPages: 1
  })
  const [loading, setLoading] = useState(false)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [page, setPage] = useState(1)

  const fetchTasks = useCallback(async () => {
    setLoading(true)
    try {
      const data = await getTasks({
        page,
        limit: 10,
        search: search || undefined,
        status: statusFilter || undefined
      })
      setTasks(data.tasks)
      setPagination(data.pagination)
    } catch (error) {
      toast.error('Failed to fetch tasks')
    } finally {
      setLoading(false)
    }
  }, [page, search, statusFilter])

  useEffect(() => {
    fetchTasks()
  }, [fetchTasks])

  const handleCreate = async (data: TaskFormData) => {
    try {
      const task = await createTask(data)
      toast.success('Task created!')
      fetchTasks()
      return task
    } catch (error) {
      toast.error('Failed to create task')
      throw error
    }
  }

  const handleUpdate = async (id: number, data: Partial<TaskFormData>) => {
    try {
      const task = await updateTask(id, data)
      toast.success('Task updated!')
      fetchTasks()
      return task
    } catch (error) {
      toast.error('Failed to update task')
      throw error
    }
  }

  const handleDelete = async (id: number) => {
    try {
      await deleteTask(id)
      toast.success('Task deleted!')
      fetchTasks()
    } catch (error) {
      toast.error('Failed to delete task')
    }
  }

  const handleToggle = async (id: number) => {
    try {
      await toggleTask(id)
      fetchTasks()
    } catch (error) {
      toast.error('Failed to toggle task')
    }
  }

  return {
    tasks, pagination, loading,
    search, setSearch,
    statusFilter, setStatusFilter,
    page, setPage,
    handleCreate, handleUpdate,
    handleDelete, handleToggle,
    fetchTasks
  }
}