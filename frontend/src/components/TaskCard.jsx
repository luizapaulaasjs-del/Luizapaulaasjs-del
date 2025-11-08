import { useState } from 'react'
import TaskForm from './TaskForm'

function TaskCard({ task, onUpdateTask, onDeleteTask }) {
  const [isEditing, setIsEditing] = useState(false)
  const [isMoving, setIsMoving] = useState(false)

  const handleEdit = async (taskData) => {
    await onUpdateTask(task.id, taskData)
    setIsEditing(false)
  }

  const handleMove = async (newStatus) => {
    setIsMoving(true)
    try {
      await onUpdateTask(task.id, {
        ...task,
        status: newStatus,
      })
    } finally {
      setIsMoving(false)
    }
  }

  const handleDelete = async () => {
    if (window.confirm('Tem certeza que deseja excluir esta tarefa?')) {
      await onDeleteTask(task.id)
    }
  }

  const getAvailableMoves = () => {
    const moves = []
    if (task.status !== 'todo') {
      moves.push({ status: 'todo', label: 'A Fazer' })
    }
    if (task.status !== 'in_progress') {
      moves.push({ status: 'in_progress', label: 'Em Progresso' })
    }
    if (task.status !== 'done') {
      moves.push({ status: 'done', label: 'Concluídas' })
    }
    return moves
  }

  if (isEditing) {
    return (
      <div className="bg-white p-4 rounded-lg shadow-md border-2 border-indigo-300">
        <TaskForm
          initialData={task}
          onSubmit={handleEdit}
          onCancel={() => setIsEditing(false)}
          isEditing
        />
      </div>
    )
  }

  return (
    <div className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200">
      <h3 className="font-semibold text-gray-800 mb-2">{task.title}</h3>
      {task.description && (
        <p className="text-gray-600 text-sm mb-3 whitespace-pre-wrap">
          {task.description}
        </p>
      )}
      
      <div className="flex flex-wrap gap-2 mt-3">
        <button
          onClick={() => setIsEditing(true)}
          className="px-3 py-1 text-sm bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
        >
          Editar
        </button>
        
        {getAvailableMoves().length > 0 && (
          <select
            value=""
            onChange={(e) => handleMove(e.target.value)}
            disabled={isMoving}
            className="px-3 py-1 text-sm bg-green-500 text-white rounded hover:bg-green-600 transition-colors cursor-pointer disabled:opacity-50"
          >
            <option value="" disabled>
              {isMoving ? 'Movendo...' : 'Mover para'}
            </option>
            {getAvailableMoves().map(move => (
              <option key={move.status} value={move.status}>
                {move.label}
              </option>
            ))}
          </select>
        )}
        
        <button
          onClick={handleDelete}
          className="px-3 py-1 text-sm bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
        >
          Excluir
        </button>
      </div>
      
      <div className="mt-3 text-xs text-gray-400">
        Criada em: {new Date(task.created_at).toLocaleDateString('pt-BR')}
      </div>
    </div>
  )
}

export default TaskCard
