import { motion, AnimatePresence } from 'framer-motion';
import { Layers, Plus } from 'lucide-react';
import type { Task } from '../types';

interface Props {
  tasks: Task[];
  onTabChange: (tab: string) => void;
}

const TAG_ORDER = ['Penting', 'Fokus', 'Hari ini', 'Ringan', 'Mendatang'];

export default function ProjectsPage({ tasks, onTabChange }: Props) {
  // Group by tag
  const grouped: Record<string, Task[]> = {};
  tasks.forEach(t => {
    if (!grouped[t.tag]) grouped[t.tag] = [];
    grouped[t.tag].push(t);
  });

  const tags = TAG_ORDER.filter(tag => grouped[tag]);
  const tagColors: Record<string, string> = {
    'Penting': 'var(--rose)',
    'Fokus': 'var(--lavender)',
    'Hari ini': 'var(--butter)',
    'Ringan': 'var(--mint)',
    'Mendatang': 'var(--sky)',
  };

  return (
    <div>
      <div style={{ marginBottom: 'var(--spacing-3xl)' }}>
        <h1 className="text-page-heading">Projects</h1>
        <p className="text-meta" style={{ marginTop: 'var(--spacing-xs)' }}>
          {tasks.length} task dikelompokkan berdasarkan kategori
        </p>
      </div>

      {tags.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          className="flex-col items-center justify-center gap-sm"
          style={{ padding: 'var(--spacing-4xl) 0', color: 'var(--text-secondary)' }}
        >
          <Layers size={48} color="var(--blue-light)" />
          <div className="text-card-title">Belum ada task</div>
          <div className="text-meta">Tambahkan task dengan kategori</div>
          <button
            onClick={() => onTabChange('Today')}
            className="btn-primary"
            style={{ marginTop: 'var(--spacing-md)', borderRadius: 'var(--radius-sm)', padding: 'var(--spacing-sm) var(--spacing-xl)' }}
          >
            <Plus size={16} style={{ marginRight: '6px' }} />
            Tambah Task
          </button>
        </motion.div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 'var(--spacing-lg)' }}>
          {tags.map((tag, gi) => {
            const taskList = grouped[tag];
            const done = taskList.filter(t => t.completed).length;
            const color = tagColors[tag] || 'var(--blue-light)';
            const pct = taskList.length === 0 ? 0 : Math.round((done / taskList.length) * 100);

            return (
              <motion.div
                key={tag}
                initial={{ opacity: 0, scale: 0.8, rotate: -2 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ type: 'spring', bounce: 0.6, delay: gi * 0.08 }}
                whileHover={{ scale: 1.02, rotate: 1 }}
                className="card"
                style={{ padding: 'var(--spacing-lg)', borderRadius: 'var(--radius-xl)', display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}
              >
                {/* Card Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-sm">
                    <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: color }} />
                    <span className="text-section-heading" style={{ color: 'var(--text-primary)' }}>{tag}</span>
                  </div>
                  <span className="text-meta">{done}/{taskList.length}</span>
                </div>

                {/* Progress bar */}
                <div style={{ height: '5px', backgroundColor: 'var(--surface-soft)', borderRadius: '3px', overflow: 'hidden' }}>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{ type: 'spring', bounce: 0, duration: 0.8, delay: gi * 0.08 }}
                    style={{ height: '100%', backgroundColor: color, borderRadius: '3px' }}
                  />
                </div>

                {/* Task list */}
                <div className="flex-col" style={{ gap: '6px' }}>
                  <AnimatePresence>
                    {taskList.map((task, ti) => (
                      <motion.div
                        key={task.id}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ type: 'spring', bounce: 0.5, delay: gi * 0.08 + ti * 0.03 }}
                        whileHover={{ scale: 1.03, x: 5 }}
                        className="flex items-center gap-sm"
                        style={{
                          padding: '8px 10px',
                          borderRadius: 'var(--radius-md)',
                          backgroundColor: task.completed ? 'transparent' : 'var(--surface-soft)',
                          opacity: task.completed ? 0.5 : 1,
                          transition: 'all 0.2s'
                        }}
                      >
                        <div style={{
                          width: '16px', height: '16px', borderRadius: '50%', flexShrink: 0,
                          backgroundColor: task.completed ? color : 'transparent',
                          border: task.completed ? 'none' : `2px solid ${color}`,
                          display: 'flex', alignItems: 'center', justifyContent: 'center'
                        }}>
                          {task.completed && <span style={{ fontSize: '9px', color: 'var(--surface)', fontWeight: 900 }}>✓</span>}
                        </div>
                        <span
                          className="text-label"
                          style={{
                            color: 'var(--text-primary)',
                            textDecoration: task.completed ? 'line-through' : 'none',
                            flex: 1,
                            fontSize: '13px',
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis'
                          }}
                        >
                          {task.title}
                        </span>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
