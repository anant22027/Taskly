import React, { useState } from 'react';
import { Task, taskApi } from './api';
import './TaskCard.css';

interface Props {
  task: Task;
  onUpdate: (task: Task) => void;
  onDelete: (id: number) => void;
}

const PRIORITY_LABELS: Record<string, string> = { low: 'Low', medium: 'Med', high: 'High' };
const STAGE_LABELS: Record<string, string> = { todo: 'Todo', in_progress: 'In Progress', done: 'Done' };

const TaskCard: React.FC<Props> = ({ task, onUpdate, onDelete }) => {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState<{ title: string; description: string; priority: 'low' | 'medium' | 'high' }>({ title: task.title, description: task.description || '', priority: task.priority });
  const [saving, setSaving] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const save = async () => {
    if (!form.title.trim()) return;
    setSaving(true);
    try {
      const updated = await taskApi.update(task.id, form);
      onUpdate(updated);
      setEditing(false);
    } finally {
      setSaving(false);
    }
  };

  const moveStage = async (stage: string) => {
    const updated = await taskApi.update(task.id, { stage: stage as any });
    onUpdate(updated);
    setMenuOpen(false);
  };

  const handleDelete = async () => {
    await taskApi.delete(task.id);
    onDelete(task.id);
    setMenuOpen(false);
  };

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  };

  if (editing) {
    return (
      <div className="task-card task-card--editing">
        <input
          className="task-edit-title"
          value={form.title}
          onChange={e => setForm({ ...form, title: e.target.value })}
          autoFocus
          placeholder="Task title..."
        />
        <textarea
          className="task-edit-desc"
          value={form.description}
          onChange={e => setForm({ ...form, description: e.target.value })}
          placeholder="Description (optional)..."
          rows={2}
        />
        <div className="task-edit-row">
          <select
            value={form.priority}
            onChange={e => setForm({ ...form, priority: e.target.value as 'low' | 'medium' | 'high' })}
            className="task-select"
          >
            <option value="low">Low priority</option>
            <option value="medium">Medium priority</option>
            <option value="high">High priority</option>
          </select>
          <div className="task-edit-actions">
            <button className="btn-ghost" onClick={() => setEditing(false)}>Cancel</button>
            <button className="btn-accent-sm" onClick={save} disabled={saving}>
              {saving ? '...' : 'Save'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`task-card fade-in priority-${task.priority}`}>
      <div className="task-card-header">
        <span className={`priority-badge priority-badge--${task.priority}`}>
          {PRIORITY_LABELS[task.priority]}
        </span>
        <div className="task-card-menu-wrap">
          <button className="task-menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
            <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
              <circle cx="8" cy="3" r="1.5"/><circle cx="8" cy="8" r="1.5"/><circle cx="8" cy="13" r="1.5"/>
            </svg>
          </button>
          {menuOpen && (
            <div className="task-menu">
              {Object.entries(STAGE_LABELS)
                .filter(([s]) => s !== task.stage)
                .map(([s, label]) => (
                  <button key={s} onClick={() => moveStage(s)}>Move to {label}</button>
                ))}
              <button onClick={() => { setEditing(true); setMenuOpen(false); }}>Edit</button>
              <button className="danger" onClick={handleDelete}>Delete</button>
            </div>
          )}
        </div>
      </div>

      <div className="task-title" onClick={() => setEditing(true)}>{task.title}</div>
      {task.description && <p className="task-desc">{task.description}</p>}

      <div className="task-card-footer">
        <span className="task-date">{formatDate(task.created_at)}</span>
        {task.stage === 'done' && (
          <span className="task-done-badge">✓ Done</span>
        )}
      </div>
    </div>
  );
};

export default TaskCard;
