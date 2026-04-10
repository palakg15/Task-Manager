function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id, !task.completed)}
      />
      <span className={task.completed ? 'done' : ''}>
        {task.title}
      </span>
      <button onClick={() => onDelete(task.id)}>delete</button>
    </li>
  )
}

export default TaskItem