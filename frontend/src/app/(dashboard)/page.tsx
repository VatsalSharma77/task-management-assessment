'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Task, TaskFormData } from '@/types'
import { useTasks } from '@/hooks/useTasks'
import TaskCard from '@/components/tasks/TaskCard'
import TaskForm from '@/components/tasks/TaskForm'
import TaskFilters from '@/components/tasks/TaskFilters'
import ConfirmDialog from '@/components/ui/ConfirmDialog'
import { Plus, LogOut, CheckSquare, Loader2 } from 'lucide-react'

export default function DashboardPage() {
  const router = useRouter()
  const [user, setUser] = useState<{ name: string; email: string } | null>(null)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingTask, setEditingTask] = useState<Task | null>(null)
  const [deleteId, setDeleteId] = useState<number | null>(null)

  const {
    tasks, pagination, loading,
    search, setSearch,
    statusFilter, setStatusFilter,
    page, setPage,
    handleCreate, handleUpdate,
    handleDelete, handleToggle
  } = useTasks()

  useEffect(() => {
    const token = localStorage.getItem('accessToken')
    const userData = localStorage.getItem('user')
    if (!token) {
      router.push('/login')
      return
    }
    if (userData) setUser(JSON.parse(userData))
  }, [router])

  const handleLogout = () => {
    const refreshToken = localStorage.getItem('refreshToken')
    if (refreshToken) {
      import('@/lib/api').then(({ logoutUser }) => logoutUser(refreshToken))
    }
    localStorage.clear()
    router.push('/login')
  }

  const handleFormSubmit = async (data: TaskFormData) => {
    if (editingTask) {
      await handleUpdate(editingTask.id, data)
    } else {
      await handleCreate(data)
    }
    setEditingTask(null)
  }

  const handleEditClick = (task: Task) => {
    setEditingTask(task)
    setIsFormOpen(true)
  }

  const handleDeleteClick = (id: number) => {
    setDeleteId(id)
  }

  const confirmDelete = async () => {
    if (deleteId) {
      await handleDelete(deleteId)
      setDeleteId(null)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckSquare className="w-6 h-6 text-blue-600" />
            <span className="font-bold text-gray-900 text-lg">TaskManager</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-500 hidden sm:block">
              Hi, {user?.name} 👋
            </span>
            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 text-sm text-gray-600 hover:text-red-600 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:block">Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">My Tasks</h1>
            <p className="text-gray-500 text-sm mt-1">
              {pagination.total} task{pagination.total !== 1 ? 's' : ''} total
            </p>
          </div>
          <button
            onClick={() => { setEditingTask(null); setIsFormOpen(true) }}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2.5 rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            <Plus className="w-4 h-4" />
            <span>Add Task</span>
          </button>
        </div>

        <TaskFilters
          search={search}
          statusFilter={statusFilter}
          onSearchChange={(val) => { setSearch(val); setPage(1) }}
          onStatusChange={(val) => { setStatusFilter(val); setPage(1) }}
        />

        {loading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
          </div>
        ) : tasks.length === 0 ? (
          <div className="text-center py-16">
            <CheckSquare className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 font-medium">No tasks found</p>
            <p className="text-gray-400 text-sm mt-1">Create your first task to get started</p>
          </div>
        ) : (
          <div className="space-y-3">
            {tasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onEdit={handleEditClick}
                onDelete={handleDeleteClick}
                onToggle={handleToggle}
              />
            ))}
          </div>
        )}

        {pagination.totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-8">
            <button
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
              className="px-4 py-2 border border-gray-300 rounded-lg text-sm disabled:opacity-50 hover:bg-gray-50 transition-colors"
            >
              Previous
            </button>
            <span className="text-sm text-gray-600">
              Page {page} of {pagination.totalPages}
            </span>
            <button
              onClick={() => setPage(p => Math.min(pagination.totalPages, p + 1))}
              disabled={page === pagination.totalPages}
              className="px-4 py-2 border border-gray-300 rounded-lg text-sm disabled:opacity-50 hover:bg-gray-50 transition-colors"
            >
              Next
            </button>
          </div>
        )}
      </main>

      <TaskForm
        isOpen={isFormOpen}
        task={editingTask}
        onSubmit={handleFormSubmit}
        onClose={() => { setIsFormOpen(false); setEditingTask(null) }}
      />

      <ConfirmDialog
        isOpen={deleteId !== null}
        message="This task will be permanently deleted."
        onConfirm={confirmDelete}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  )
}