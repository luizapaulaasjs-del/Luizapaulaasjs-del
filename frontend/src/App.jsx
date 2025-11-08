import { useState, useEffect } from 'react'
import Board from './components/Board'
import './App.css'

const API_URL = 'http://localhost:8080'

function App() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Carregar tarefas do backend
  const fetchTasks = async () => {
    try {
      setLoading(true)
      setError(null)
      const response = await fetch(`${API_URL}/tasks`)
      if (!response.ok) {
        throw new Error('Erro ao carregar tarefas')
      }
      const data = await response.json()
      setTasks(data || [])
    } catch (err) {
      setError(err.message)
      console.error('Erro ao buscar tarefas:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchTasks()
  }, [])

  // Criar nova tarefa
  const createTask = async (taskData) => {
    try {
      setError(null)
      const response = await fetch(`${API_URL}/tasks`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(taskData),
      })
      if (!response.ok) {
        throw new Error('Erro ao criar tarefa')
      }
      const newTask = await response.json()
      setTasks([...tasks, newTask])
      return newTask
    } catch (err) {
      setError(err.message)
      console.error('Erro ao criar tarefa:', err)
      throw err
    }
  }

  // Atualizar tarefa
  const updateTask = async (id, taskData) => {
    try {
      setError(null)
      const response = await fetch(`${API_URL}/tasks/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(taskData),
      })
      if (!response.ok) {
        throw new Error('Erro ao atualizar tarefa')
      }
      const updatedTask = await response.json()
      setTasks(tasks.map(task => task.id === id ? updatedTask : task))
      return updatedTask
    } catch (err) {
      setError(err.message)
      console.error('Erro ao atualizar tarefa:', err)
      throw err
    }
  }

  // Deletar tarefa
  const deleteTask = async (id) => {
    try {
      setError(null)
      const response = await fetch(`${API_URL}/tasks/${id}`, {
        method: 'DELETE',
      })
      if (!response.ok) {
        throw new Error('Erro ao deletar tarefa')
      }
      setTasks(tasks.filter(task => task.id !== id))
    } catch (err) {
      setError(err.message)
      console.error('Erro ao deletar tarefa:', err)
      throw err
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        <header className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Mini Kanban
          </h1>
          <p className="text-gray-600">
            Gerencie suas tarefas de forma simples e eficiente
          </p>
        </header>

        {error && (
          <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
            <strong>Erro:</strong> {error}
          </div>
        )}

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
          </div>
        ) : (
          <Board
            tasks={tasks}
            onCreateTask={createTask}
            onUpdateTask={updateTask}
            onDeleteTask={deleteTask}
          />
        )}
      </div>
    </div>
  )
}

export default App
