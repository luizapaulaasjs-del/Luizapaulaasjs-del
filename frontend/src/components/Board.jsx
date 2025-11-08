import { useState } from 'react'
import Column from './Column'
import TaskForm from './TaskForm'

const COLUMNS = [
  { id: 'todo', title: 'A Fazer', status: 'todo' },
  { id: 'in_progress', title: 'Em Progresso', status: 'in_progress' },
  { id: 'done', title: 'Concluídas', status: 'done' },
]

function Board({ tasks, onCreateTask, onUpdateTask, onDeleteTask }) {
  const [showForm, setShowForm] = useState(false)

  const handleCreateTask = async (taskData) => {
    await onCreateTask({ ...taskData, status: 'todo' })
    setShowForm(false)
  }

  const getTasksByStatus = (status) => {
    return tasks.filter(task => task.status === status)
  }

  return (
    <div>
      <div className="mb-6 flex justify-center">
        <button
          onClick={() => setShowForm(!showForm)}
          className="px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 transition-colors duration-200"
        >
          {showForm ? 'Cancelar' : '+ Nova Tarefa'}
        </button>
      </div>

      {showForm && (
        <div className="mb-6 max-w-2xl mx-auto">
          <TaskForm
            onSubmit={handleCreateTask}
            onCancel={() => setShowForm(false)}
          />
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {COLUMNS.map(column => (
          <Column
            key={column.id}
            title={column.title}
            status={column.status}
            tasks={getTasksByStatus(column.status)}
            onUpdateTask={onUpdateTask}
            onDeleteTask={onDeleteTask}
          />
        ))}
      </div>
    </div>
  )
}

export default Board
