import { Task } from './Task';

export function TaskList({ tasks, deleteTask, dispatch }) {
  return (
    <div>
      {tasks?.map((task) => (
        <Task
          key={task?.id}
          dispatch={dispatch}
          deleteTask={deleteTask}
          task={task}
        />
      ))}
    </div>
  );
}
