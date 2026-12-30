import { useCallback, useEffect, useState } from 'react';

function readSaved() {
  try {
    const data = JSON.parse(localStorage.getItem('tasks'));
    return Array.isArray(data) ? data : null;
  } catch {
    return null;
  }
}

export function useTasks() {
  const [tasks, setTasks] = useState(readSaved);
  const [error, setError] = useState(false);

  const load = useCallback(() => {
    fetch('/tasks.json')
      .then((res) => {
        if (!res.ok) throw new Error('Request failed');
        return res.json();
      })
      .then(setTasks)
      .catch(() => setError(true));
  }, []);

  useEffect(() => {
    if (tasks === null) load();
  }, [tasks, load]);

  useEffect(() => {
    if (tasks !== null) localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  function retry() {
    setError(false);
    load();
  }

  return { tasks, setTasks, error, retry };
}