export function Summary({ tasks }) {
  const summaryObj = {
    todo: 0,
    'in-progress': 0,
    done: 0,
  };
  tasks?.forEach((task) => {
    if (task?.status === 'todo') {
      summaryObj.todo += 1;
    }
    if (task?.status === 'in-progress') {
      summaryObj['in-progress'] += 1;
    }
    if (task?.status === 'done') {
      summaryObj.done += 1;
    }
  });
  return (
    <div>
      <h3>Summary</h3>
      <ul>
        <li>todo: {summaryObj.todo}</li>
        <li>in-progress {summaryObj['in-progress']}</li>
        <li>done: {summaryObj.done}</li>
      </ul>
      <p>total: {tasks?.length}</p>
    </div>
  );
}
