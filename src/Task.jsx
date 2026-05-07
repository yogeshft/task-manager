import { Button } from './Button';

export function Task({ task, deleteTask, dispatch }) {
  const day = new Date(task?.createdAt).getDate();
  const month = new Date(task?.createdAt)
    .toLocaleString('en-IN', { month: 'long' })
    .toLowerCase();
  const year = new Date(task?.createdAt).getFullYear();
  return (
    <div className="task">
      <input type="checkbox" name="taskcheck" />
      <div>
        <p>{task?.title}</p>
        <p>
          {day} {month} {year}
        </p>
      </div>
      <div className={task?.status}>
        <p>{task?.status}</p>
      </div>

      <div>
        <Button
          handleClick={() =>
            dispatch({
              type: 'EDITFORM',
              payload: task?.id,
            })
          }
        >
          Edit
        </Button>
        <Button handleClick={() => deleteTask(task?.id)}>Delete</Button>
      </div>
    </div>
  );
}
