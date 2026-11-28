import { useState } from 'react'

interface TaskInputProps {
  onAdd: (text: string) => void
}

export function TaskInput({ onAdd }: TaskInputProps) {
  const [input, setInput] = useState('')

  function handleSubmit() {
    const text = input.trim()
    if (text === '') return
    onAdd(text)
    setInput('')
  }

  return (
    <div className="task-input">
      <input
        type="text"
        placeholder="Nueva tarea..."
        value={input}
        onChange={e => setInput(e.target.value)}
        onKeyDown={e => e.key === 'Enter' && handleSubmit()}
      />
      <button onClick={handleSubmit}>Agregar</button>
    </div>
  )
}
