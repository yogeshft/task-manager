import { useEffect, useReducer } from 'react';
import './app.css';
import { TaskForm } from './TaskForm';
import { TaskList } from './TaskList';
import { Header } from './Header';
import { Summary } from './Summary';
import { Filters } from './Filters';
import { useLocalStorage, filterData } from './useLocalStorage';

const initialState = {
  editForm: null,
  filter: 'all',
  query: '',
  mode: 'light',
  past: [],
  future: [],
};

function reducer(state, action) {
  switch (action.type) {
    case 'mode':
      return { ...state, mode: action.payload };
    case 'EDITFORM':
      return { ...state, editForm: action.payload };
    case 'FILTER':
      return { ...state, filter: action.payload };
    case 'QUERY':
      return { ...state, query: action.payload };
    case 'SAVE_HISTORY':
      return {
        ...state,
        past: [...state.past, action.payload],
        future: [],
      };
    case 'UNDO':
      if (state.past.length === 0) return state;

      return {
        ...state,
        editForm: null,
        past: state.past.slice(0, -1),
        future: [action.payload, ...state.future],
      };
    case 'REDO':
      if (state.future.length === 0) return state;

      return {
        ...state,
        editForm: null,
        past: [...state.past, action.payload],
        future: state.future.slice(1),
      };
    default:
      return state;
  }
}

function App() {
  const [tasks, setTasks] = useLocalStorage('todos', []);

  const [{ editForm, filter, query, mode, past, future }, dispatch] =
    useReducer(reducer, initialState);

  console.log('re-renders');

  const currentFieldToEdit =
    editForm !== null ? tasks.find((todo) => todo.id === editForm) : null;

  const filteredData = filterData(tasks, query, filter);

  function handleToggleRedo(isRedo) {
    if (isRedo) {
      if (future.length === 0) return;

      setTasks(future[0]);
      dispatch({ type: 'REDO', payload: tasks });
      return;
    }

    if (past.length === 0) return;

    setTasks(past[past.length - 1]);
    dispatch({ type: 'UNDO', payload: tasks });
  }

  useEffect(
    function () {
      async function fetchDefaultTasks() {
        try {
          const localData = window.localStorage.getItem('todos');
          if (localData && JSON.parse(localData).length > 0) return;

          const response = await fetch('data.json');
          const data = await response.json();
          setTasks(data);
        } catch (error) {
          console.log(error);
        }
      }

      fetchDefaultTasks();
    },
    [setTasks],
  );

  function addTask(taskToAdd) {
    dispatch({ type: 'SAVE_HISTORY', payload: tasks });
    setTasks((allPreviousTask) => [...allPreviousTask, taskToAdd]);
  }

  function deleteTask(id) {
    dispatch({ type: 'SAVE_HISTORY', payload: tasks });
    setTasks((allPreviousTask) =>
      allPreviousTask.filter((task) => task.id !== id),
    );
    dispatch({ type: 'EDITFORM', payload: null });
  }

  function toggleTheme() {
    dispatch({ type: 'mode', payload: mode === 'dark' ? 'light' : 'dark' });
  }

  function editTask(id, body) {
    dispatch({ type: 'SAVE_HISTORY', payload: tasks });
    setTasks((allPreviousTask) =>
      allPreviousTask.map((task) => {
        if (task.id === id) {
          return {
            ...task,
            title: body?.title ? body?.title : task.title,
            description: body?.description
              ? body?.description
              : task.description,
            status: body?.status ? body?.status : task.status,
          };
        } else {
          return task;
        }
      }),
    );

    // setEditForm(null);
    dispatch({ type: 'EDITFORM', payload: null });
  }
  return (
    <div className={`app ${mode}`}>
      <Header handleToggleRedo={handleToggleRedo} toggleTheme={toggleTheme} />

      <div className="panel_container">
        <div className="left-panel panel">
          <TaskForm
            key={editForm || 'new-task'}
            flag={editForm ? true : false}
            body={currentFieldToEdit}
            editTask={editTask}
            handleAddTask={addTask}
          />
          <Summary tasks={tasks} />
        </div>
        <div className="right-panel panel">
          <Filters query={query} filter={filter} dispatch={dispatch} />
          <TaskList
            dispatch={dispatch}
            deleteTask={deleteTask}
            tasks={filteredData}
          />
        </div>
      </div>
    </div>
  );
}
export default App;
