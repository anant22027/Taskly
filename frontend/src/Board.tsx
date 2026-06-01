import React, { useState, useEffect, useCallback } from 'react';
import { taskApi, Task } from './api';
import { useAuth } from './AuthContext';
import TaskCard from './TaskCard';
import AddTaskModal from './AddTaskModal';
import './Board.css';

const STAGES = [
  { key: 'todo', label: 'Todo', color: 'var(--todo)' },
  { key: 'in_progress', label: 'In Progress', color: 'var(--inprog)' },
  { key: 'done', label: 'Done', color: 'var(--done)' },
];

const Board: React.FC = () => {
  const { user, logout } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [modalStage, setModalStage] = useState('todo');
  const [filter, setFilter] = useState<'all' | 'low' | 'medium' | 'high'>('all');

  const fetchTasks = useCallback(async () => {
    try {
      const data = await taskApi.list();
      setTasks(data);
    } catch {
      setError('Failed to load tasks');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchTasks(); }, [fetchTasks]);

  const handleAdd = (task: Task) => setTasks(prev => [task, ...prev]);
  const handleUpdate = (updated: Task) => setTasks(prev => prev.map(t => t.id === updated.id ? updated : t));
  const handleDelete = (id: number) => setTasks(prev => prev.filter(t => t.id !== id));

  const openModal = (stage: string) => { setModalStage(stage); setShowModal(true); };

  const getGreeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const filteredTasks = filter === 'all' ? tasks : tasks.filter(t => t.priority === filter);

  const tasksByStage = (stage: string) => filteredTasks.filter(t => t.stage === stage);

  const stats = {
    total: tasks.length,
    done: tasks.filter(t => t.stage === 'done').length,
    high: tasks.filter(t => t.priority === 'high' && t.stage !== 'done').length,
  };

  const today = new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' });

  return (
    <div className="board-root">
      {/* Header */}
      <header className="board-header">
        <div className="board-header-left">
          <div className="board-brand">
            <span className="board-brand-mark">✦</span>
            <span>Taskly</span>
          </div>
        </div>
        <div className="board-header-right">
          <span className="board-date">{today}</span>
          <div className="board-user">
            <div className="board-avatar">{user?.username[0].toUpperCase()}</div>
            <span>{user?.username}</span>
          </div>
          <button className="btn-logout" onClick={logout} title="Sign out">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 2H2v12h4M11 11l3-3-3-3M14 8H6"/>
            </svg>
          </button>
        </div>
      </header>

      {/* Hero */}
      <div className="board-hero">
        <div>
          <h1>{getGreeting()}, {user?.username} ✦</h1>
          <p className="board-subtitle">
            {stats.total === 0
              ? 'No tasks yet. Add something to get started.'
              : `${stats.done} of ${stats.total} tasks done${stats.high > 0 ? ` · ${stats.high} high priority pending` : ''}`
            }
          </p>
        </div>
        <button className="btn-new-task" onClick={() => openModal('todo')}>
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="8" y1="2" x2="8" y2="14"/><line x1="2" y1="8" x2="14" y2="8"/>
          </svg>
          New task
        </button>
      </div>

      {/* Progress bar */}
      {stats.total > 0 && (
        <div className="board-progress-wrap">
          <div className="board-progress-bar">
            <div
              className="board-progress-fill"
              style={{ width: `${(stats.done / stats.total) * 100}%` }}
            />
          </div>
          <span className="board-progress-label">{Math.round((stats.done / stats.total) * 100)}% complete</span>
        </div>
      )}

      {/* Filter */}
      <div className="board-filters">
        {(['all', 'high', 'medium', 'low'] as const).map(f => (
          <button
            key={f}
            className={`filter-btn ${filter === f ? 'active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f === 'all' ? 'All tasks' : `${f.charAt(0).toUpperCase() + f.slice(1)} priority`}
          </button>
        ))}
      </div>

      {/* Board */}
      {loading ? (
        <div className="board-loading">
          <div className="loading-dots">
            <span /><span /><span />
          </div>
        </div>
      ) : error ? (
        <div className="board-error">{error}</div>
      ) : (
        <div className="board-columns">
          {STAGES.map(stage => {
            const stageTasks = tasksByStage(stage.key);
            return (
              <div key={stage.key} className="column">
                <div className="column-header">
                  <div className="column-label">
                    <span className="column-dot" style={{ background: stage.color }} />
                    <span className="column-title">{stage.label}</span>
                    <span className="column-count">{stageTasks.length}</span>
                  </div>
                  <button
                    className="column-add-btn"
                    onClick={() => openModal(stage.key)}
                    title={`Add to ${stage.label}`}
                  >
                    <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <line x1="8" y1="2" x2="8" y2="14"/><line x1="2" y1="8" x2="14" y2="8"/>
                    </svg>
                  </button>
                </div>

                <div className={`column-body ${stage.key === 'done' && stageTasks.length > 0 ? 'column-body--done' : ''}`}>
                  {stageTasks.length === 0 ? (
                    <div className="column-empty" onClick={() => openModal(stage.key)}>
                      <span>+</span>
                      <p>Add a task</p>
                    </div>
                  ) : (
                    stageTasks.map(task => (
                      <TaskCard
                        key={task.id}
                        task={task}
                        onUpdate={handleUpdate}
                        onDelete={handleDelete}
                      />
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {showModal && (
        <AddTaskModal
          defaultStage={modalStage}
          onAdd={handleAdd}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
};

export default Board;
