import { motion, AnimatePresence } from 'framer-motion';
import { CalendarDays, Calendar } from 'lucide-react';
import type { Task } from '../types';

interface Props {
  tasks: Task[];
}

export default function UpcomingPage({ tasks }: Props) {
  const todayStr = new Date().toISOString().split('T')[0];
  const upcoming = tasks.filter(t => t.dueDate && t.dueDate > todayStr);

  // Group by date
  const grouped: Record<string, Task[]> = {};
  upcoming.forEach(t => {
    const key = t.dueDate!;
    if (!grouped[key]) grouped[key] = [];
    grouped[key].push(t);
  });
  const sortedDates = Object.keys(grouped).sort();

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    const diff = Math.ceil((d.getTime() - new Date(todayStr).getTime()) / (1000 * 60 * 60 * 24));
    if (diff === 1) return 'Besok';
    if (diff <= 7) return d.toLocaleDateString('id-ID', { weekday: 'long' });
    return d.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long' });
  };

  const daysUntil = (dateStr: string) => {
    const diff = Math.ceil((new Date(dateStr).getTime() - new Date(todayStr).getTime()) / (1000 * 60 * 60 * 24));
    return diff === 1 ? '1 hari lagi' : `${diff} hari lagi`;
  };

  return (
    <div>
      <div style={{ marginBottom: 'var(--spacing-3xl)' }}>
        <h1 className="text-page-heading">Upcoming 🗓️</h1>
        <p className="text-meta" style={{ marginTop: 'var(--spacing-xs)' }}>
          {upcoming.length} task terjadwal ke depan
        </p>
      </div>

      {sortedDates.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          className="flex-col items-center justify-center gap-sm"
          style={{ padding: 'var(--spacing-4xl) 0', color: 'var(--text-secondary)' }}
        >
          <CalendarDays size={48} color="var(--sky)" />
          <div className="text-card-title">Tidak ada jadwal mendatang</div>
          <div className="text-meta">Tambahkan task dengan tanggal di halaman Today</div>
        </motion.div>
      ) : (
        <div className="flex-col gap-2xl" style={{ gap: 'var(--spacing-2xl)' }}>
          {sortedDates.map((dateStr, di) => (
            <motion.div
              key={dateStr}
              initial={{ opacity: 0, scale: 0.8, rotate: 2 }} 
              animate={{ opacity: 1, scale: 1, rotate: 0 }} 
              transition={{ type: 'spring', bounce: 0.5, delay: di * 0.07 }}
            >
              {/* Date Header */}
              <div className="flex items-center gap-md" style={{ marginBottom: 'var(--spacing-md)' }}>
                <div style={{
                  width: '48px', height: '48px', borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--sky)',
                  display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <div style={{ fontSize: '18px', fontWeight: 900, lineHeight: 1, color: 'var(--text-primary)' }}>
                    {new Date(dateStr).getDate()}
                  </div>
                  <div style={{ fontSize: '10px', fontWeight: 700, color: 'var(--text-primary)', opacity: 0.7 }}>
                    {new Date(dateStr).toLocaleDateString('id-ID', { month: 'short' }).toUpperCase()}
                  </div>
                </div>
                <div>
                  <div className="text-section-heading" style={{ color: 'var(--text-primary)' }}>{formatDate(dateStr)}</div>
                  <div className="text-meta">{daysUntil(dateStr)} • {grouped[dateStr].length} task</div>
                </div>
              </div>

              {/* Tasks */}
              <div className="flex-col gap-sm" style={{ paddingLeft: '60px' }}>
                <AnimatePresence>
                  {grouped[dateStr].map((task, ti) => (
                    <motion.div
                      key={task.id}
                      initial={{ opacity: 0, scale: 0.9 }} 
                      animate={{ opacity: 1, scale: 1 }} 
                      transition={{ type: 'spring', bounce: 0.4, delay: di * 0.07 + ti * 0.04 }}
                      whileHover={{ scale: 1.02, x: 4 }}
                      className="flex items-center gap-md"
                      style={{
                        padding: 'var(--spacing-md) var(--spacing-lg)',
                        backgroundColor: task.completed ? 'var(--surface-soft)' : 'var(--surface)',
                        borderRadius: 'var(--radius-lg)',
                        border: '1px solid var(--border-soft)',
                        opacity: task.completed ? 0.6 : 1
                      }}
                    >
                      <div style={{
                        width: '10px', height: '10px', borderRadius: '50%', flexShrink: 0,
                        backgroundColor: task.tagColor
                      }} />
                      <div style={{ flex: 1 }}>
                        <div className="text-label" style={{ color: 'var(--text-primary)', textDecoration: task.completed ? 'line-through' : 'none' }}>
                          {task.title}
                        </div>
                      </div>
                      <div className="chip" style={{ backgroundColor: task.tagColor }}>{task.tag}</div>
                      <div className="flex items-center gap-xs text-meta">
                        <Calendar size={12} />
                        {new Date(dateStr).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {/* Connector line */}
              {di < sortedDates.length - 1 && (
                <div style={{ marginLeft: '23px', marginTop: 'var(--spacing-md)', width: '2px', height: '24px', backgroundColor: 'var(--border-soft)', borderRadius: '2px' }} />
              )}
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
