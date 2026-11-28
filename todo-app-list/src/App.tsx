import { useState } from 'react'
import type { Filter, Task } from './types'
import { useLocalStorage } from './hooks/useLocalStorage'
import { TaskInput } from './components/TaskInput'
import { TaskList } from './components/TaskList'
import { TaskFilters } from './components/TaskFilters'

const EMPTY_MESSAGES: Record<Filter, string> = {
  all: 'No hay tareas aún.',
  pending: 'No tenés tareas pendientes. ¡Bien!',
  completed: 'Todavía no completaste ninguna tarea.',
}

function App() {
  // Parte 2 (A): las tareas se persisten con el custom hook useLocalStorage.
  const [tasks, setTasks] = useLocalStorage<Task[]>('todo-tasks', [])
  const [filter, setFilter] = useState<Filter>('all')

  const addTask = (text: string) => {
    const newTask: Task = { id: Date.now(), text, done: false }
    setTasks(prev => [newTask, ...prev])
  }

  const toggleTask = (id: number) => {
    setTasks(prev => prev.map(t => (t.id === id ? { ...t, done: !t.done } : t)))
  }

  const removeTask = (id: number) => {
    setTasks(prev => prev.filter(t => t.id !== id))
  }

  const editTask = (id: number, text: string) => {
    setTasks(prev => prev.map(t => (t.id === id ? { ...t, text } : t)))
  }

  const pendingCount = tasks.filter(t => !t.done).length

  const visibleTasks = tasks.filter(t => {
    if (filter === 'pending') return !t.done
    if (filter === 'completed') return t.done
    return true
  })

  return (
    <div className="app">
      <h1>Todo List</h1>

      <TaskInput onAdd={addTask} />
      <TaskFilters current={filter} onChange={setFilter} />

      <TaskList
        tasks={visibleTasks}
        emptyMessage={EMPTY_MESSAGES[filter]}
        onToggle={toggleTask}
        onRemove={removeTask}
        onEdit={editTask}
      />

      <p className="counter">
        {pendingCount === 1
          ? '1 tarea pendiente'
          : `${pendingCount} tareas pendientes`}
      </p>
    </div>
  )
}

export default App
