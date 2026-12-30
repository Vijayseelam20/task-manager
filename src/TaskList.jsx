import TaskItem from './TaskItem';

export default function TaskList({ tasks, ...actions }) {
  if (tasks.length === 0) return <p>No tasks to show.</p>;

  return (
    <ul>
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} {...actions} />
      ))}
    </ul>
  );
}