'use client'
import { Task } from '@/types'
import { Pencil, Trash2, CheckCircle2, Circle, Clock, AlertCircle } from 'lucide-react'

interface Props {
  task: Task
  onEdit: (task: Task) => void
  onDelete: (id: number) => void
  onToggle: (id: number) => void
}

const statusConfig = {
  pending: {
    label: 'Pending',
    class: 'bg-yellow-100 text-yellow-700',
    icon: Clock
  },
  in_progress: {
    label: 'In Progress',
    class: 'bg-blue-100 text-blue-700',
    icon: AlertCircle
  },
  completed: {
    label: 'Completed',
    class: 'bg-green-100 text-green-700',
    icon: CheckCircle2
  }
}

export default function TaskCard({ task, onEdit, onDelete, onToggle }: Props) {
  const config = statusConfig[task.status]
  const StatusIcon = config.icon

  return (
    <div className={`bg-white border rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow ${task.completed ? 'opacity-70' : ''}`}>
      <div className="flex items-start gap-3">
        {/* Toggle Button */}
        <button
          onClick={() => onToggle(task.id)}
          className="mt-0.5 flex-shrink-0 text-gray-400 hover:text-blue-600 transition-colors"
        >
          {task.completed
            ? <CheckCircle2 className="w-5 h-5 text-green-500" />
            : <Circle className="w-5 h-5" />
          }
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <h3 className={`font-medium text-gray-900 ${task.completed ? 'line-through text-gray-400' : ''}`}>
            {task.title}
          </h3>
          {task.description && (
            <p className="text-sm text-gray-500 mt-1 truncate">{task.description}</p>
          )}
          <div className="flex items-center gap-2 mt-2">
            <span className={`inline-flex items-center gap-1 text-xs px-2 py-1 rounded-full font-medium ${config.class}`}>
              <StatusIcon className="w-3 h-3" />
              {config.label}
            </span>
            <span className="text-xs text-gray-400">
              {new Date(task.created_at).toLocaleDateString()}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1 flex-shrink-0">
          <button
            onClick={() => onEdit(task)}
            className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <Pencil className="w-4 h-4 text-gray-500" />
          </button>
          <button
            onClick={() => onDelete(task.id)}
            className="p-1.5 hover:bg-red-50 rounded-lg transition-colors"
          >
            <Trash2 className="w-4 h-4 text-red-500" />
          </button>
        </div>
      </div>
    </div>
  )
}