import TaskCard from './TaskCard'

const COLUMN_COLORS = {
  todo: 'bg-gray-100 border-gray-300',
  in_progress: 'bg-blue-50 border-blue-300',
  done: 'bg-green-50 border-green-300',
}

const COLUMN_HEADER_COLORS = {
  todo: 'bg-gray-200 text-gray-800',
  in_progress: 'bg-blue-200 text-blue-900',
  done: 'bg-green-200 text-green-900',
}

function Column({ title, status, tasks, onUpdateTask, onDeleteTask }) {
  return (
    <div className={`rounded-lg border-2 ${COLUMN_COLORS[status]} overflow-hidden shadow-lg`}>
      <div className={`p-4 ${COLUMN_HEADER_COLORS[status]} font-bold text-lg`}>
        <h2>{title}</h2>
        <span className="text-sm font-normal opacity-75">
          {tasks.length} {tasks.length === 1 ? 'tarefa' : 'tarefas'}
        </span>
      </div>
      <div className="p-4 space-y-3 min-h-[400px]">
        {tasks.length === 0 ? (
          <p className="text-gray-400 text-center mt-8">
            Nenhuma tarefa
          </p>
        ) : (
          tasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              onUpdateTask={onUpdateTask}
              onDeleteTask={onDeleteTask}
            />
          ))
        )}
      </div>
    </div>
  )
}

export default Column
