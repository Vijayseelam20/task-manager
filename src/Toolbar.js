export default function Toolbar({ tab, onTab, search, onSearch, sortBy, onSort, left }) {
  return (
    <div>
      {['All', 'Active', 'Completed'].map((name) => (
        <button key={name} aria-pressed={tab === name} onClick={() => onTab(name)}>
          {name}
        </button>
      ))}
      <p>{left} {left === 1 ? 'task' : 'tasks'} left</p>
      <label>
        Search
        <input value={search} onChange={(e) => onSearch(e.target.value)} />
      </label>
      <label>
        Sort by
        <select value={sortBy} onChange={(e) => onSort(e.target.value)}>
          <option value="date">Due date</option>
          <option value="priority">Priority</option>
        </select>
      </label>
    </div>
  );
}