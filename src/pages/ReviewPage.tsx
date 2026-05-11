import { motion, AnimatePresence } from 'framer-motion';
import { ClipboardCheck, Trophy, Trash2 } from 'lucide-react';
import type { Task } from '../types';

interface Props {
  tasks: Task[];
  onDelete: (id: string) => void;
  onUpdate: (id: string, updates: Partial<Task>) => void;
}

export default function ReviewPage({ tasks, onDelete, onUpdate }: Props) {
  const done = tasks.filter(t => t.completed);
  const allTasks = tasks;
  const totalDone = done.length;
  const total = allTasks.length;
  const pct = total === 0 ? 0 : Math.round((totalDone / total) * 100);

  const tagStats: Record<string, { done: number; total: number; color: string }> = {};
  allTasks.forEach(t => {
    if (!tagStats[t.tag]) tagStats[t.tag] = { done: 0, total: 0, color: t.tagColor };
    tagStats[t.tag].total++;
    if (t.completed) tagStats[t.tag].done++;
  });

  return (
    <div>
      <div style={{ marginBottom: 'var(--spacing-3xl)' }}>
        <h1 className="text-page-heading">Review</h1>
        <p className="text-meta" style={{ marginTop: 'var(--spacing-xs)' }}>
          {totalDone} task berhasil kamu selesaikan!
        </p>
      </div>

      {/* Trophy Banner */}
      {totalDone > 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5, rotate: -5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ type: 'spring', bounce: 0.6 }}
          whileHover={{ scale: 1.03, rotate: 2 }}
          style={{
            background: 'linear-gradient(135deg, var(--pink) 0%, var(--blue-light) 100%)',
            borderRadius: 'var(--radius-xl)',
            padding: 'var(--spacing-xl) var(--spacing-2xl)',
            marginBottom: 'var(--spacing-2xl)',
            display: 'flex', alignItems: 'center', gap: 'var(--spacing-xl)'
          }}
        >
          <Trophy size={48} color="var(--text-primary)" />
          <div>
            <div style={{ fontWeight: 900, fontSize: '22px', color: 'var(--text-primary)' }}>
              {pct === 100 ? 'Semua selesai! 🎉' : `${pct}% done, keren!`}
            </div>
            <div className="text-meta" style={{ marginTop: '4px' }}>
              {totalDone} dari {total} task • Semangat terus!
            </div>
          </div>
        </motion.div>
      )}

      {/* Per-tag stats */}
      {Object.keys(tagStats).length > 0 && (
        <div style={{ marginBottom: 'var(--spacing-2xl)' }}>
          <h3 className="text-section-heading" style={{ marginBottom: 'var(--spacing-md)', color: 'var(--text-secondary)' }}>Ringkasan per Kategori</h3>
          <div className="flex-col gap-sm">
            {Object.entries(tagStats).map(([tag, stat], i) => (
              <motion.div
                key={tag}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: 'spring', bounce: 0.5, delay: i * 0.05 }}
                whileHover={{ scale: 1.02, x: 4 }}
                className="flex items-center gap-md"
                style={{ padding: 'var(--spacing-md) var(--spacing-lg)', backgroundColor: 'var(--surface)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-soft)' }}
              >
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: stat.color, flexShrink: 0 }} />
                <span className="text-label" style={{ flex: 1, color: 'var(--text-primary)' }}>{tag}</span>
                <span className="text-meta">{stat.done}/{stat.total}</span>
                <div style={{ width: '80px', height: '6px', backgroundColor: 'var(--surface-soft)', borderRadius: '3px', overflow: 'hidden' }}>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${stat.total === 0 ? 0 : (stat.done / stat.total) * 100}%` }}
                    transition={{ type: 'spring', bounce: 0, duration: 0.8, delay: i * 0.05 }}
                    style={{ height: '100%', backgroundColor: stat.color }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Completed task list */}
      <h3 className="text-section-heading" style={{ marginBottom: 'var(--spacing-md)', color: 'var(--text-secondary)' }}>
        Selesai ({totalDone})
      </h3>

      {done.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          className="flex-col items-center justify-center gap-sm"
          style={{ padding: 'var(--spacing-4xl) 0', color: 'var(--text-secondary)' }}
        >
          <ClipboardCheck size={48} color="var(--blue-light)" />
          <div className="text-card-title">Belum ada task selesai</div>
          <div className="text-meta">Centang task di halaman Today</div>
        </motion.div>
      ) : (
        <div className="flex-col gap-sm">
          <AnimatePresence>
            {done.map((task, i) => (
              <motion.div
                key={task.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5, rotate: 5 }}
                transition={{ type: 'spring', bounce: 0.4, delay: i * 0.03 }}
                whileHover={{ scale: 1.02, x: 4 }}
                className="flex items-center gap-md"
                style={{
                  padding: 'var(--spacing-md) var(--spacing-lg)',
                  backgroundColor: 'var(--surface)',
                  borderRadius: 'var(--radius-lg)',
                  border: '1px solid var(--border-soft)',
                  opacity: 0.75
                }}
              >
                <div style={{ width: '20px', height: '20px', borderRadius: '50%', backgroundColor: 'var(--mint)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <span style={{ fontSize: '11px', color: 'var(--surface)', fontWeight: 900 }}>✓</span>
                </div>
                <div style={{ flex: 1 }}>
                  <div className="text-label" style={{ color: 'var(--text-secondary)', textDecoration: 'line-through' }}>{task.title}</div>
                  {task.dueDate && <div className="text-meta">{new Date(task.dueDate).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}</div>}
                </div>
                <div className="chip" style={{ backgroundColor: task.tagColor }}>{task.tag}</div>
                <button
                  onClick={() => onUpdate(task.id, { completed: false })}
                  className="text-meta"
                  style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px', color: 'var(--text-secondary)', fontSize: '11px', whiteSpace: 'nowrap' }}
                >
                  Batalkan
                </button>
                <button
                  onClick={() => onDelete(task.id)}
                  className="action-btn delete-btn"
                  style={{ flexShrink: 0 }}
                  aria-label="Hapus"
                >
                  <Trash2 size={14} />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
