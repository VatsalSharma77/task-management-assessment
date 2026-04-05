import { Router } from 'express'
import {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
  toggleTask
} from '../controllers/task.controller'
import { protect } from '../middleware/auth.middleware'
import { validateTask } from '../middleware/validate.middleware'

const router = Router()

router.use(protect)

router.get('/', getTasks)
router.post('/', validateTask, createTask)
router.get('/:id', getTaskById)
router.patch('/:id', updateTask)
router.delete('/:id', deleteTask)
router.patch('/:id/toggle', toggleTask)

export default router