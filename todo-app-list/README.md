## Cómo ejecutarla

```bash
npm install
npm run dev
npm run build
```

## Estructura

```
src/
├── App.tsx                    # Estado principal, filtros y contador
├── main.tsx                   # Punto de entrada
├── types.ts                   # Tipos Task y Filter
├── index.css                  # Estilos
├── hooks/
│   └── useLocalStorage.ts     # Custom hook (Parte 2, opción A)
└── components/
    ├── TaskInput.tsx          # Input + botón para agregar tareas
    ├── TaskList.tsx           # Lista de tareas (incluye edición de cada ítem)
    └── TaskFilters.tsx        # Botones Todas / Pendientes / Completadas
```

## Parte 1: mejoras implementadas

Se implementaron las cinco mejoras propuestas:

1. **Persistencia en localStorage**: las tareas no se pierden al recargar la página (ver Parte 2).
2. **Editar tareas**: botón "Editar" en cada tarea; `Enter` o "Guardar" confirma, `Escape` o "Cancelar" descarta. Si el texto queda vacío se conserva el original.
3. **Filtros**: Todas, Pendientes y Completadas. Cada filtro tiene su propio mensaje cuando no hay resultados.
4. **Separación en componentes**: `TaskInput` y `TaskList` (más `TaskFilters`). `App` mantiene el estado y se lo pasa a los hijos mediante *props* (datos hacia abajo, eventos hacia arriba con callbacks).
5. **Contador de tareas pendientes** debajo de la lista.

Además se hicieron correcciones al proyecto base: el archivo `vite.config.ts.ts` se renombró a `vite.config.ts`, se quitó la dependencia `tailwind` (no se usaba y no es el paquete correcto) y se agregó `index.css`, porque las clases `done` y `linea-tarea` no tenían estilos.

## Parte 2: Opción A, `useEffect` + Custom Hook

Se creó el hook **`useLocalStorage`** (`src/hooks/useLocalStorage.ts`) y se usa en `App.tsx` para persistir las tareas:

```ts
const [tasks, setTasks] = useLocalStorage<Task[]>('todo-tasks', [])
```

### Cómo funciona

- **Misma interfaz que `useState`**: devuelve `[valor, setValor]`, así que el resto de la app no cambia. Es genérico (`<T>`), por lo que sirve para cualquier tipo de dato.
- **Lectura inicial**: `useState` recibe una *función* (inicialización perezosa). Esta se ejecuta solo en el primer render, lee la clave de `localStorage` y la convierte con `JSON.parse`. Si no existe o falla, usa el valor inicial.
- **Escritura con `useEffect`**: un efecto con dependencias `[key, value]` guarda el valor con `JSON.stringify` cada vez que cambia. Así toda modificación (agregar, editar, completar, borrar) se persiste automáticamente, sin llamar a `localStorage` desde los componentes.
- **Manejo de errores**: ambas operaciones están en `try/catch` por si el almacenamiento está lleno, bloqueado o el JSON está corrupto.
- **Actualizaciones funcionales**: en `App.tsx` se usa `setTasks(prev => ...)` para trabajar siempre con el valor más reciente.

La ventaja de un custom hook es que la lógica de persistencia queda aislada y reutilizable (por ejemplo, podría guardar también el filtro elegido con otra clave).

## Tecnologías

React 19, TypeScript, Vite.
