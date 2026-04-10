import TaskItem from './TaskItem'

function TaskList({ tasks, onToggle, onDelete, filter, setFilter }) {
  const completed = tasks.filter(t => t.completed).length
  const total = tasks.length

  return (
    <div>
      <div className="list-header">
        <p className="task-count">{total} tasks · {completed} done</p>
        <div className="filters">
          <button
            className={filter === 'all' ? 'filter-btn active' : 'filter-btn'}
            onClick={() => setFilter('all')}
          >
            all
          </button>
          <button
            className={filter === 'incomplete' ? 'filter-btn active' : 'filter-btn'}
            onClick={() => setFilter('incomplete')}
          >
            incomplete
          </button>
          <button
            className={filter === 'completed' ? 'filter-btn active' : 'filter-btn'}
            onClick={() => setFilter('completed')}
          >
            completed
          </button>
        </div>
      </div>

      {tasks.length === 0 ? (
        <p className="empty">no tasks here.</p>
      ) : (
        <ul>
          {tasks.map(task => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={onToggle}
              onDelete={onDelete}
            />
          ))}
        </ul>
      )}
    </div>
  )
}

export default TaskList