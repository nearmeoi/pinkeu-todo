import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Circle, Flame, Star, Sun } from 'lucide-react';
import type { Task } from '../types';

interface Props {
  tasks: Task[];
  onTabChange: (tab: string) => void;
}

export default function DashboardPage({ tasks, onTabChange }: Props) {
  const quotes = [
    "Yuk, satu langkah lagi!",
    "Fokus ke progres, bukan kesempurnaan.",
    "Task kecil hari ini, hasil besar besok!",
    "Semangat! Kamu pasti bisa!",
    "Istirahat sejenak itu perlu, lho."
  ];
  const randomQuote = useMemo(() => quotes[Math.floor(Math.random() * quotes.length)], []);

  const todayStr = new Date().toISOString().split('T')[0];
  const total = tasks.length;
  const done = tasks.filter(t => t.completed).length;
  const todayTasks = tasks.filter(t => !t.dueDate || t.dueDate === todayStr || t.dueDate < todayStr);
  const todayDone = todayTasks.filter(t => t.completed).length;
  const upcoming = tasks.filter(t => t.dueDate && t.dueDate > todayStr);
  const penting = tasks.filter(t => t.tag === 'Penting' && !t.completed);
  const pct = total === 0 ? 0 : Math.round((done / total) * 100);

  const cards = [
    { label: 'Hari ini', value: todayTasks.length - todayDone, sub: `${todayDone} selesai`, color: 'var(--blue-light)', icon: Sun, tab: 'Today' },
    { label: 'Mendatang', value: upcoming.length, sub: 'task terjadwal', color: 'var(--blue)', icon: Star, tab: 'Upcoming' },
    { label: 'Penting', value: penting.length, sub: 'perlu perhatian', color: 'var(--pink)', icon: Flame, tab: 'Today' },
    { label: 'Total Selesai', value: done, sub: `dari ${total} task`, color: 'var(--pink)', icon: CheckCircle2, tab: 'Review' },
  ];

  const recentActive = tasks.filter(t => !t.completed).slice(0, 5);

  return (
    <div>
      {/* Greeting */}
      <div style={{ marginBottom: 'var(--spacing-xl)', display: 'flex', flexDirection: 'column', gap: 'var(--spacing-sm)' }}>
        <h1 className="text-page-heading" style={{ fontSize: '32px', letterSpacing: '-0.02em' }}>
          Alooow <span className="sketchy-wiggle" style={{ display: 'inline-block' }}></span>
        </h1>
        <p className="text-meta" style={{ fontWeight: 600, color: 'var(--blue)', fontStyle: 'italic' }}>
          "{randomQuote}"
        </p>
        <div className="flex items-center gap-sm" style={{ marginTop: '4px' }}>
          <div className="sketchy-border-sm" style={{ backgroundColor: 'var(--lavender)', padding: '4px 12px', fontSize: '12px', fontWeight: 800 }}>
            STATISTIK HARI INI
          </div>
          <p className="text-meta" style={{ fontWeight: 600 }}>
            <span className="doodle-text">{pct}%</span> Selesai
          </p>
        </div>
      </div>

      {/* Perlu Dikerjakan — NOW ABOVE progress card */}
      {recentActive.length > 0 && (
        <div style={{ marginBottom: 'var(--spacing-xl)' }}>
          <h3 className="text-section-heading" style={{ marginBottom: 'var(--spacing-md)', color: 'var(--text-secondary)' }}>Perlu dikerjakan</h3>
          <div className="flex-col gap-sm">
            {recentActive.map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, scale: 0.8, x: -20 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                transition={{ type: 'spring', bounce: 0.4, delay: 0.1 + i * 0.05 }}
                whileHover={{ scale: 1.02, x: 5 }}
                className="flex items-center gap-md card sketchy-border-sm"
                style={{ padding: 'var(--spacing-md) var(--spacing-lg)' }}
              >
                <Circle size={16} color="var(--peach)" />
                <div style={{ flex: 1 }}>
                  <div className="text-label" style={{ color: 'var(--text-primary)' }}>{t.title}</div>
                  {t.dueDate && <div className="text-meta">{new Date(t.dueDate).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}</div>}
                </div>
                <div className="chip sketchy-border-sm" style={{ backgroundColor: t.tagColor }}>{t.tag}</div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Big Progress Arc */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ type: 'spring', bounce: 0.6 }}
        whileHover={{ scale: 1.02, rotate: 1 }}
        className="sketchy-border"
        style={{
          background: 'linear-gradient(135deg, var(--pink) 0%, var(--blue) 100%)',
          padding: 'var(--spacing-2xl)',
          marginBottom: 'var(--spacing-xl)',
          color: 'var(--surface)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 'var(--spacing-xl)',
          boxShadow: '8px 8px 0px var(--text-primary)'
        }}
      >
        <div>
          <div style={{ fontSize: '13px', fontWeight: 600, opacity: 0.8, marginBottom: '8px' }}>PROGRES KESELURUHAN</div>
          <div style={{ fontSize: '52px', fontWeight: 900, lineHeight: 1 }}>{pct}%</div>
          <div style={{ fontSize: '14px', opacity: 0.8, marginTop: '8px' }}>{done} dari {total} task selesai</div>
        </div>
        <div style={{ position: 'relative', width: '100px', height: '100px', flexShrink: 0 }}>
          <svg width="100" height="100" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="10" />
            <motion.circle
              cx="50" cy="50" r="40" fill="none" stroke="white" strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 40}`}
              initial={{ strokeDashoffset: 2 * Math.PI * 40 }}
              animate={{ strokeDashoffset: 2 * Math.PI * 40 * (1 - pct / 100) }}
              transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
              transform="rotate(-90 50 50)"
            />
          </svg>
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '18px', color: 'white' }}>
            {done}/{total}
          </div>
        </div>
      </motion.div>

      {/* Stat Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-md)', marginBottom: 'var(--spacing-2xl)' }}>
        {cards.map((c, i) => {
          const Icon = c.icon;
          return (
            <motion.div
              key={c.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', bounce: 0.5, delay: 0.1 + i * 0.05 }}
              whileHover={{ scale: 1.05, rotate: i % 2 === 0 ? 2 : -2, y: -4 }}
              onClick={() => onTabChange(c.tab)}
              className="card sketchy-border-sm"
              style={{ padding: 'var(--spacing-lg)', cursor: 'pointer' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--spacing-sm)' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: c.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon size={18} color="var(--text-primary)" />
                </div>
              </div>
              <div style={{ fontSize: '28px', fontWeight: 900, lineHeight: 1, color: 'var(--text-primary)' }}>{c.value}</div>
              <div className="text-label" style={{ color: 'var(--text-primary)', marginTop: '4px' }}>{c.label}</div>
              <div className="text-meta">{c.sub}</div>
            </motion.div>
          );
        })}
      </div>

      {/* Empty State */}
      {total === 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex-col items-center sketchy-border"
          style={{
            padding: 'var(--spacing-4xl) var(--spacing-xl)',
            marginTop: 'var(--spacing-xl)',
            backgroundColor: 'var(--surface)',
            textAlign: 'center',
            gap: 'var(--spacing-lg)',
            boxShadow: 'var(--shadow-md)'
          }}
        >
          <motion.div
            animate={{
              rotate: [0, 5, -5, 0],
              y: [0, -10, 0]
            }}
            transition={{
              repeat: Infinity,
              duration: 4,
              ease: "easeInOut"
            }}
            style={{
              backgroundColor: 'var(--yellow)',
              padding: '24px',
              borderRadius: '50%',
              display: 'inline-flex',
              marginBottom: 'var(--spacing-md)',
              border: '2px solid var(--text-primary)',
              boxShadow: '4px 4px 0px var(--text-primary)'
            }}
          >
            <Sun size={48} color="var(--text-primary)" strokeWidth={2.5} />
          </motion.div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-xs)' }}>
            <div className="text-section-heading" style={{ color: 'var(--text-primary)' }}>Kosong Melompong! 💨</div>
            <div className="text-meta" style={{ fontSize: '15px', color: 'var(--text-secondary)', maxWidth: '240px', margin: '0 auto' }}>
              Dashboard-mu masih bersih nih. Yuk, mulai buat rencana hari ini agar lebih teratur!
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.05, rotate: 2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onTabChange('Today')}
            className="btn-primary sketchy-border-sm"
            style={{
              marginTop: 'var(--spacing-md)',
              backgroundColor: 'var(--pink)',
              width: '100%',
              fontSize: '16px',
              fontWeight: 800
            }}
          >
            Mulai Menulis!
          </motion.button>
        </motion.div>
      )}
    </div>
  );
}
