import type { Filter } from '../types'

interface TaskFiltersProps {
  current: Filter
  onChange: (filter: Filter) => void
}

const OPTIONS: { value: Filter; label: string }[] = [
  { value: 'all', label: 'Todas' },
  { value: 'pending', label: 'Pendientes' },
  { value: 'completed', label: 'Completadas' },
]

export function TaskFilters({ current, onChange }: TaskFiltersProps) {
  return (
    <div className="filters">
      {OPTIONS.map(opt => (
        <button
          key={opt.value}
          className={current === opt.value ? 'active' : ''}
          onClick={() => onChange(opt.value)}
        >
          {opt.label}
        </button>
      ))}
    </div>
  )
}
