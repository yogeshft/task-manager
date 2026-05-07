export function Filters({ filter, query, dispatch }) {
  return (
    <div>
      <select
        value={filter}
        onChange={(e) => dispatch({ type: 'FILTER', payload: e.target.value })}
      >
        <option value="all">All Tasks</option>
        <option value="todo">To-do</option>
        <option value="in-progress">In-progress</option>
        <option value="done">Done</option>
      </select>
      <div>
        <input
          type="text"
          value={query}
          onChange={(e) => dispatch({ type: 'QUERY', payload: e.target.value })}
          placeholder="search task here"
        />
      </div>
    </div>
  );
}
