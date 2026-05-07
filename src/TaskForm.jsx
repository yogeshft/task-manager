import { useState } from 'react';
import { Button } from './Button';

export function TaskForm({ handleAddTask, editTask, flag, body }) {
  const [title, setTitle] = useState(function () {
    return flag === true ? (body?.title ?? '') : '';
  });
  const [description, setDescription] = useState(function () {
    return flag === true ? (body?.description ?? '') : '';
  });
  const [status, setStatus] = useState(function () {
    return flag === true ? (body?.status ?? 'todo') : 'todo';
  });

  function handleFormSubmit(e) {
    e.preventDefault();

    if (!title || !description || !status) {
      return alert('please fill all the detils');
    }

    if (!flag) {
      const reqObj = {
        title,
        description,
        status,
        id: crypto.randomUUID(),
        createdAt: Date.now(),
      };

      handleAddTask(reqObj);
    } else {
      const reqObj = {
        title,
        description,
        status,
        id: body.id,
        createdAt: body.createdAt,
      };
      editTask(reqObj.id, reqObj);
    }

    setTitle('');
    setDescription('');
    setStatus('todo');
  }

  return (
    <form className="task-form" onSubmit={handleFormSubmit}>
      <h3> {flag ? 'Edit' : 'Add'} Task</h3>
      <div className="form-element">
        <label htmlFor="todo-title">Title</label>
        <input
          id="todo-title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>
      <div className="form-element">
        <label htmlFor="todo-description">Description</label>
        <textarea
          id="todo-description"
          type="textarea"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>
      <div className="form-element">
        <label htmlFor="todo-status">Status</label>
        <select
          id="todo-status"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="todo">todo</option>
          <option value="in-progress">in-progress</option>
          <option value="done">done</option>
        </select>
      </div>

      <Button>{flag ? 'Edit' : '+ Add'} Task</Button>
    </form>
  );
}
