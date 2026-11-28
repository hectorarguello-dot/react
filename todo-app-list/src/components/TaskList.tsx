import { useState } from 'react'
import type { Task } from '../types'

interface TaskListProps {
  tasks: Task[]
  emptyMessage: string
  onToggle: (id: number) => void
  onRemove: (id: number) => void
  onEdit: (id: number, text: string) => void
}

interface TaskItemProps {
  task: Task
  onToggle: (id: number) => void
  onRemove: (id: number) => void
  onEdit: (id: number, text: string) => void
}

function TaskItem({ task, onToggle, onRemove, onEdit }: TaskItemProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [draft, setDraft] = useState(task.text)

  function startEditing() {
    setDraft(task.text)
    setIsEditing(true)
  }

  function save() {
    const text = draft.trim()
    // Si queda vacío, se descarta el cambio y se conserva el texto original.
    if (text !== '' && text !== task.text) onEdit(task.id, text)
    setIsEditing(false)
  }

  function cancel() {
    setIsEditing(false)
  }

  if (isEditing) {
    return (
      <li className="linea-tarea">
        <input
          autoFocus
          className="edit-input"
          value={draft}
          onChange={e => setDraft(e.target.value)}
          onKeyDown={e => {
            if (e.key === 'Enter') save()
            if (e.key === 'Escape') cancel()
          }}
        />
        <button onClick={save} title="Guardar">Guardar</button>
        <button onClick={cancel} title="Cancelar">Cancelar</button>
      </li>
    )
  }

  return (
    <li className="linea-tarea">
      <span
        className={task.done ? 'done' : ''}
        onClick={() => onToggle(task.id)}
        title="Marcar como completada"
      >
        {task.text}
      </span>
      <button onClick={startEditing} title="Editar tarea">Editar</button>
      <button onClick={() => onRemove(task.id)} title="Eliminar tarea">x</button>
    </li>
  )
}

export function TaskList({ tasks, emptyMessage, onToggle, onRemove, onEdit }: TaskListProps) {
  return (
    <ul className="lista-tareas">
      {tasks.length === 0 && <li className="empty">{emptyMessage}</li>}
      {tasks.map(task => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onRemove={onRemove}
          onEdit={onEdit}
        />
      ))}
    </ul>
  )
}
