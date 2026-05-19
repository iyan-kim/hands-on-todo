import { useState, type FormEvent } from 'react';
import type { Priority } from '../types/todo';

interface Props {
  onAdd: (title: string, priority: Priority, dueDate?: string) => void;
}

const PRIORITIES: { value: Priority; label: string }[] = [
  { value: 'low', label: '낮음' },
  { value: 'medium', label: '보통' },
  { value: 'high', label: '높음' },
];

export function TodoForm({ onAdd }: Props) {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [dueDate, setDueDate] = useState('');

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd(title, priority, dueDate || undefined);
    setTitle('');
    setDueDate('');
  }

  const today = new Date().toISOString().split('T')[0];

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <input
          className="title-input"
          type="text"
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="새 할 일을 입력하세요..."
          autoFocus
        />
        <button className="add-btn" type="submit">
          추가
        </button>
      </div>
      <div className="form-row form-meta">
        <div className="option-group">
          <span className="meta-label">우선순위</span>
          {PRIORITIES.map(p => (
            <button
              key={p.value}
              type="button"
              className={`priority-btn priority-${p.value} ${priority === p.value ? 'active' : ''}`}
              onClick={() => setPriority(p.value)}
            >
              {p.label}
            </button>
          ))}
        </div>
        <div className="option-group">
          <span className="meta-label">마감일</span>
          <input
            type="date"
            className="date-input"
            value={dueDate}
            onChange={e => setDueDate(e.target.value)}
            min={today}
          />
        </div>
      </div>
    </form>
  );
}
