const rank = { High: 0, Medium: 1, Low: 2 };

export function getVisibleTasks(tasks, tab, search, sortBy) {
  return tasks
    .filter((t) => tab === 'All' || (tab === 'Completed') === t.completed)
    .filter((t) => t.title.toLowerCase().includes(search.trim().toLowerCase()))
    .sort((a, b) =>
      sortBy === 'priority'
        ? rank[a.priority] - rank[b.priority]
        : (a.dueDate ?? '9999').localeCompare(b.dueDate ?? '9999')
    );
}