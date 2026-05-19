import { useState, type KeyboardEvent } from 'react';
import type { Todo, Priority } from '../types/todo';

interface Props {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (
    id: string,
    updates: Partial<Pick<Todo, 'title' | 'priority' | 'dueDate'>>
  ) => void;
}

const PRIORITY_LABELS: Record<Priority, string> = {
  low: '낮음',
  medium: '보통',
  high: '높음',
};

const PRIORITIES: Priority[] = ['low', 'medium', 'high'];

function isOverdue(dueDate: string): boolean {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const due = new Date(dueDate + 'T00:00:00');
  return due < today;
}

function formatDate(dateStr: string): string {
  return new Date(dateStr + 'T00:00:00').toLocaleDateString('ko-KR', {
    month: 'short',
    day: 'numeric',
  });
}

export function TodoItem({ todo, onToggle, onDelete, onUpdate }: Props) {
  const [editing, setEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);
  const [editPriority, setEditPriority] = useState<Priority>(todo.priority);
  const [editDueDate, setEditDueDate] = useState(todo.dueDate ?? '');

  function startEdit() {
    setEditTitle(todo.title);
    setEditPriority(todo.priority);
    setEditDueDate(todo.dueDate ?? '');
    setEditing(true);
  }

  function saveEdit() {
    if (!editTitle.trim()) return;
    onUpdate(todo.id, {
      title: editTitle.trim(),
      priority: editPriority,
      dueDate: editDueDate || undefined,
    });
    setEditing(false);
  }

  function cancelEdit() {
    setEditing(false);
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') saveEdit();
    if (e.key === 'Escape') cancelEdit();
  }

  const overdue =
    !todo.completed && todo.dueDate !== undefined && isOverdue(todo.dueDate);

  if (editing) {
    return (
      <li className="todo-item editing">
        <input
          className="edit-title-input"
          value={editTitle}
          onChange={e => setEditTitle(e.target.value)}
          onKeyDown={handleKeyDown}
          autoFocus
        />
        <div className="edit-meta">
          <div className="option-group">
            {PRIORITIES.map(p => (
              <button
                key={p}
                type="button"
                className={`priority-btn priority-${p} ${editPriority === p ? 'active' : ''}`}
                onClick={() => setEditPriority(p)}
              >
                {PRIORITY_LABELS[p]}
              </button>
            ))}
          </div>
          <input
            type="date"
            className="date-input"
            value={editDueDate}
            onChange={e => setEditDueDate(e.target.value)}
          />
        </div>
        <div className="edit-actions">
          <button className="save-btn" onClick={saveEdit}>
            저장
          </button>
          <button className="cancel-btn" onClick={cancelEdit}>
            취소
          </button>
        </div>
      </li>
    );
  }

  return (
    <li
      className={`todo-item ${todo.completed ? 'completed' : ''} ${overdue ? 'overdue' : ''}`}
    >
      <input
        type="checkbox"
        className="todo-checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        aria-label={`${todo.title} 완료 표시`}
      />
      <div className="todo-content" onDoubleClick={startEdit}>
        <span className="todo-title">{todo.title}</span>
        <div className="todo-meta">
          <span className={`priority-badge priority-${todo.priority}`}>
            {PRIORITY_LABELS[todo.priority]}
          </span>
          {todo.dueDate && (
            <span className={`due-date ${overdue ? 'overdue-text' : ''}`}>
              {overdue ? '기한 초과 · ' : ''}{formatDate(todo.dueDate)}
            </span>
          )}
        </div>
      </div>
      <div className="todo-actions">
        <button
          className="action-btn edit-btn"
          onClick={startEdit}
          aria-label="수정"
        >
          수정
        </button>
        <button
          className="action-btn delete-btn"
          onClick={() => onDelete(todo.id)}
          aria-label="삭제"
        >
          삭제
        </button>
      </div>
    </li>
  );
}
