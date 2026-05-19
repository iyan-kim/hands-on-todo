import type { Todo } from '../types/todo';

const KEY = 'todos-app-v1';

export function loadTodos(): Todo[] {
  try {
    const data = localStorage.getItem(KEY);
    return data ? (JSON.parse(data) as Todo[]) : [];
  } catch {
    return [];
  }
}

export function saveTodos(todos: Todo[]): void {
  localStorage.setItem(KEY, JSON.stringify(todos));
}
