import React, { useState, useRef, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutDashboard, Sun, Layers, CalendarDays, ClipboardCheck, Plus, Check, Trash2, Edit2, Calendar, ChevronLeft, ChevronRight, MessageSquare, Bell, Settings, LayoutGrid, Folder, CheckSquare, Smile, Info } from 'lucide-react';
import type { Task } from './types';
import DashboardPage from './pages/DashboardPage';
import UpcomingPage from './pages/UpcomingPage';
import ProjectsPage from './pages/ProjectsPage';
import ReviewPage from './pages/ReviewPage';

const initialTasks: Task[] = [];

const TAGS = [
  { label: 'Hari ini', color: 'var(--blue-light)' },
  { label: 'Penting', color: 'var(--pink)' },
  { label: 'Fokus', color: 'var(--blue-light)' },
  { label: 'Ringan', color: 'var(--pink)' },
  { label: 'Mendatang', color: 'var(--blue)' }
];

const NAV_ITEMS = [
  { name: 'Dashboard', icon: LayoutDashboard },
  { name: 'Today', icon: Sun },
  { name: 'Projects', icon: Layers },
  { name: 'Upcoming', icon: CalendarDays },
  { name: 'Review', icon: ClipboardCheck },
];

function CustomDatePicker({ isOpen, onClose, selectedDate, onSelect }: { isOpen: boolean, onClose: () => void, selectedDate: string, onSelect: (date: string) => void }) {
  const [currentMonth, setCurrentMonth] = useState(() => new Date(selectedDate || new Date().toISOString().split('T')[0]));

  useEffect(() => {
    if (isOpen) {
      setCurrentMonth(new Date(selectedDate || new Date().toISOString().split('T')[0]));
    }
  }, [isOpen, selectedDate]);

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = new Date(year, month, 1).getDay();

  const prevMonth = (e: React.MouseEvent) => { e.stopPropagation(); setCurrentMonth(new Date(year, month - 1, 1)); }
  const nextMonth = (e: React.MouseEvent) => { e.stopPropagation(); setCurrentMonth(new Date(year, month + 1, 1)); }

  const monthNames = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
  const dayNames = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];

  const days = [];
  for (let i = 0; i < firstDayOfMonth; i++) {
    days.push(null);
  }
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(i);
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <div
            style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 99 }}
            onClick={(e) => { e.stopPropagation(); onClose(); }}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.5, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.5, rotate: 5 }}
            transition={{ type: 'spring', bounce: 0.6 }}
            onClick={(e) => e.stopPropagation()}
            style={{
              position: 'absolute',
              top: 'calc(100% + 8px)',
              left: 0,
              backgroundColor: 'var(--surface)',
              borderRadius: 'var(--radius-xl)',
              padding: 'var(--spacing-md)',
              boxShadow: 'var(--shadow-lg)',
              border: '1px solid var(--border-soft)',
              zIndex: 100,
              width: '280px'
            }}
          >
            <div className="flex justify-between items-center" style={{ marginBottom: 'var(--spacing-md)' }}>
              <button type="button" onClick={prevMonth} className="chip" style={{ padding: '6px', border: '1px solid var(--border-soft)', background: 'var(--surface)', cursor: 'pointer' }}>
                <ChevronLeft size={16} />
              </button>
              <div className="text-label" style={{ fontWeight: 800, color: 'var(--text-primary)' }}>{monthNames[month]} {year}</div>
              <button type="button" onClick={nextMonth} className="chip" style={{ padding: '6px', border: '1px solid var(--border-soft)', background: 'var(--surface)', cursor: 'pointer' }}>
                <ChevronRight size={16} />
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px', marginBottom: '8px' }}>
              {dayNames.map(d => (
                <div key={d} className="text-meta" style={{ textAlign: 'center', fontWeight: 700, color: 'var(--text-secondary)' }}>{d}</div>
              ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px' }}>
              {days.map((d, i) => {
                if (d === null) return <div key={`empty-${i}`} />;

                const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
                const isSelected = dateStr === selectedDate;
                const isToday = dateStr === new Date().toISOString().split('T')[0];

                return (
                  <motion.button
                    type="button"
                    key={i}
                    whileTap={{ scale: 0.8 }}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelect(dateStr);
                      onClose();
                    }}
                    style={{
                      height: '32px',
                      borderRadius: '50%',
                      border: isSelected ? 'none' : (isToday ? '2px solid var(--pink)' : 'none'),
                      backgroundColor: isSelected ? 'var(--pink)' : 'transparent',
                      color: isSelected ? 'var(--text-primary)' : 'var(--text-primary)',
                      fontWeight: isSelected || isToday ? 800 : 500,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '13px'
                    }}
                  >
                    {d}
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function DatePickerInput({ value, onChange }: { value: string, onChange: (val: string) => void }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div style={{ position: 'relative' }}>
      <div
        className="flex items-center gap-xs date-input"
        onClick={() => setIsOpen(true)}
      >
        <Calendar size={14} color="var(--text-secondary)" />
        <span style={{ minWidth: '70px', display: 'inline-block' }}>
          {value ? new Date(value).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }) : 'Pilih Tanggal'}
        </span>
      </div>
      <CustomDatePicker
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        selectedDate={value}
        onSelect={onChange}
      />
    </div>
  );
}

export default function App() {
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('todopop_tasks');
    return saved ? JSON.parse(saved) : initialTasks;
  });
  const [activeTab, setActiveTab] = useState('today');
  const [activeFilter, setActiveFilter] = useState('All Tasks');
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskTag, setNewTaskTag] = useState(TAGS[0]);
  const [showAddModal, setShowAddModal] = useState(false);

  const todayStr = new Date().toISOString().split('T')[0];
  const [selectedDateFilter, setSelectedDateFilter] = useState(todayStr);
  const [referenceDate, setReferenceDate] = useState(todayStr);
  const [newTaskDate, setNewTaskDate] = useState(todayStr);
  const [showDatePicker, setShowDatePicker] = useState(false);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('todopop_tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    setNewTaskDate(selectedDateFilter);
  }, [selectedDateFilter]);

  const weekDays = useMemo(() => {
    const days = [];
    const ref = new Date(referenceDate);
    for (let i = -1; i < 6; i++) {
      const d = new Date(ref);
      d.setDate(ref.getDate() + i);
      days.push(d);
    }
    return days;
  }, [referenceDate]);

  const shiftReferenceDate = (days: number) => {
    const d = new Date(referenceDate);
    d.setDate(d.getDate() + days);
    setReferenceDate(d.toISOString().split('T')[0]);
  };

  const displayedTasks = tasks.filter(task => {
    // First, standard tab-based filtering
    let baseFilter = true;
    switch (activeTab) {
      case 'projects': baseFilter = task.project !== 'General'; break;
      case 'upcoming': baseFilter = !!(task.dueDate && task.dueDate > todayStr); break;
      case 'review': baseFilter = task.completed; break;
      case 'dashboard':
      case 'today':
      default:
        if (selectedDateFilter === todayStr) {
          baseFilter = !task.dueDate || task.dueDate === selectedDateFilter || task.dueDate < todayStr;
        } else {
          baseFilter = task.dueDate === selectedDateFilter;
        }
    }

    if (!baseFilter) return false;

    // Second, apply the chip filter if in Today tab
    if (activeTab === 'today' && activeFilter !== 'All Tasks') {
      return task.tag === activeFilter;
    }

    return true;
  });

  const completedCount = displayedTasks.filter(t => t.completed).length;
  const progress = displayedTasks.length === 0 ? 0 : Math.round((completedCount / displayedTasks.length) * 100);

  const updateTask = (id: string, updates: Partial<Task>) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, ...updates } : t));
  };

  const deleteTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    const newTask: Task = {
      id: Date.now().toString(),
      title: newTaskTitle,
      project: 'General',
      tag: newTaskTag.label,
      tagColor: newTaskTag.color,
      completed: false,
      dueDate: newTaskDate || undefined,
    };
    setTasks(prev => [newTask, ...prev]);
    setNewTaskTitle('');
    setNewTaskTag(TAGS[0]);
    setNewTaskDate(selectedDateFilter);
    setShowAddModal(false); // Close modal after adding
  };

  const activeTasks = displayedTasks.filter(t => !t.completed);
  const completedTasks = displayedTasks.filter(t => t.completed);

  return (
    <div className="app-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="text-section-heading" style={{ padding: '0 var(--spacing-lg)', marginBottom: 'var(--spacing-lg)' }}>
          TodoPop
        </div>

        <nav className="flex-col gap-sm">
          {NAV_ITEMS.map(item => {
            const Icon = item.icon;
            const isActive = activeTab === item.name;
            return (
              <button
                key={item.name}
                className={`sidebar-item ${isActive ? 'active' : ''}`}
                onClick={() => setActiveTab(item.name)}
              >
                {isActive && (
                  <motion.div
                    layoutId="sidebar-active"
                    className="sidebar-active-bg"
                    style={{
                      position: 'absolute',
                      inset: 0,
                      backgroundColor: 'var(--surface-soft)',
                      borderRadius: 'var(--radius-lg)',
                      zIndex: 0
                    }}
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <Icon className="sidebar-icon" size={20} style={{ zIndex: 1, position: 'relative' }} />
                <span style={{ zIndex: 1, position: 'relative' }}>{item.name}</span>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {activeTab.toLowerCase() === 'dashboard' && <DashboardPage tasks={tasks} onTabChange={(t) => setActiveTab(t.toLowerCase())} />}
        {activeTab.toLowerCase() === 'projects' && <ProjectsPage tasks={tasks} onTabChange={(t) => setActiveTab(t.toLowerCase())} />}
        {activeTab.toLowerCase() === 'upcoming' && <UpcomingPage tasks={tasks} />}
        {activeTab.toLowerCase() === 'review' && <ReviewPage tasks={tasks} onDelete={deleteTask} onUpdate={updateTask} />}
        {activeTab.toLowerCase() === 'today' && (
          <motion.div className="w-full" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
            {/* Header */}
            <div className="flex justify-between items-center mb-lg">
              <h1 className="text-xl font-bold" style={{ margin: 0 }}>My Tasks</h1>
            </div>

            {/* Filter Chips */}
            <div className="flex gap-sm overflow-x-auto pb-sm hide-scrollbar" style={{ margin: '0 -20px', padding: '0 20px 16px 20px' }}>
              {['All Tasks', 'Personal', 'Work', 'Urgent'].map((filter) => (
                <motion.button
                  key={filter}
                  whileHover={{ scale: 1.05, rotate: -2 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveFilter(filter)}
                  className={`sketchy-border-sm`}
                  style={{
                    padding: '6px 16px',
                    backgroundColor: activeFilter === filter ? 'var(--pink)' : 'var(--surface)',
                    color: 'var(--text-primary)',
                    fontWeight: 600,
                    fontSize: '13px',
                    whiteSpace: 'nowrap',
                    cursor: 'pointer'
                  }}
                >
                  {filter}
                </motion.button>
              ))}
            </div>

            {/* Task List */}
            <div className="task-list-container">
              <AnimatePresence mode='popLayout'>
                {displayedTasks.map((task) => (
                  <TaskItem
                    key={task.id}
                    task={task}
                    onUpdate={updateTask}
                    onDelete={deleteTask}
                  />
                ))}
              </AnimatePresence>
              {displayedTasks.length === 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="empty-state"
                  style={{ marginTop: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}
                >
                  <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{ repeat: Infinity, duration: 3 }}
                    style={{ backgroundColor: 'var(--blue-light)', padding: '16px', borderRadius: '50%', display: 'inline-flex' }}
                    className="sketchy-border"
                  >
                    <Sun size={32} color="var(--text-primary)" />
                  </motion.div>
                  <p className="text-card-title" style={{ color: 'var(--text-secondary)' }}>Belum ada task nih!</p>
                  <p className="text-meta">Tap tombol + untuk mulai</p>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}

        {/* FAB - Floating Action Button (only show on Today tab) */}
        <AnimatePresence>
          {activeTab.toLowerCase() === 'today' && (
            <motion.button
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0, rotate: 180 }}
              whileHover={{ scale: 1.1, rotate: 15 }}
              whileTap={{ scale: 0.9 }}
              transition={{ type: 'spring', bounce: 0.6 }}
              onClick={() => setShowAddModal(true)}
              className="sketchy-border"
              style={{
                position: 'absolute',
                bottom: '100px',
                right: '20px',
                width: '56px',
                height: '56px',
                borderRadius: '50%',
                backgroundColor: 'var(--pink)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                zIndex: 20,
                boxShadow: '4px 4px 0px var(--text-primary)'
              }}
            >
              <Plus size={28} color="white" strokeWidth={3} />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Add Task Modal / Bottom Sheet */}
        <AnimatePresence>
          {showAddModal && (
            <>
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setShowAddModal(false)}
                style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundColor: 'rgba(0,0,0,0.4)',
                  zIndex: 30
                }}
              />
              {/* Sheet */}
              <motion.div
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                exit={{ y: '100%' }}
                transition={{ type: 'spring', bounce: 0.3, duration: 0.5 }}
                className="sketchy-border"
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  backgroundColor: 'var(--surface)',
                  borderRadius: '24px 24px 0 0',
                  padding: '24px 20px 40px 20px',
                  zIndex: 40,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '16px'
                }}
              >
                {/* Handle */}
                <div style={{ width: '40px', height: '4px', backgroundColor: 'var(--border-color)', borderRadius: '2px', margin: '0 auto -8px' }} />

                <h2 className="text-section-heading" style={{ textAlign: 'center' }}>Task Baru ✏️</h2>

                <form onSubmit={(e) => { addTask(e); setShowAddModal(false); }} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <input
                    type="text"
                    placeholder="Apa yang mau dikerjakan?"
                    value={newTaskTitle}
                    onChange={(e) => setNewTaskTitle(e.target.value)}
                    autoFocus
                    className="add-input sketchy-border-sm"
                    style={{ width: '100%', padding: '14px 16px', fontSize: '16px' }}
                  />

                  {/* Tag Selector */}
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    {TAGS.map(tag => (
                      <motion.button
                        type="button"
                        key={tag.label}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setNewTaskTag(tag)}
                        className="sketchy-border-sm"
                        style={{
                          padding: '6px 14px',
                          fontSize: '13px',
                          fontWeight: 700,
                          backgroundColor: newTaskTag.label === tag.label ? tag.color : 'var(--surface)',
                          cursor: 'pointer'
                        }}
                      >
                        {tag.label}
                      </motion.button>
                    ))}
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02, rotate: 1 }}
                    whileTap={{ scale: 0.97 }}
                    className="btn-primary sketchy-border-sm"
                    style={{ width: '100%', fontSize: '16px', fontWeight: 800, marginTop: '4px' }}
                  >
                    Tambah Task
                  </motion.button>
                </form>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </main>

      {/* Bottom Nav */}
      <nav className="bottom-nav sketchy-border">
        {['Dashboard', 'Today', 'Projects', 'Review'].map((item, i) => {
          const isActive = activeTab === item.toLowerCase();
          const icons = [<LayoutGrid size={22} />, <Sun size={22} />, <Folder size={22} />, <CheckSquare size={22} />];
          const rotation = i % 2 === 0 ? 3 : -3;

          return (
            <motion.button
              key={item}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bottom-nav-item"
              onClick={() => setActiveTab(item.toLowerCase())}
              style={{
                color: 'white',
                border: 'none',
                background: 'transparent',
                position: 'relative',
                padding: '10px 8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                cursor: 'pointer',
                flex: 1
              }}
            >
              {isActive && (
                <motion.div
                  layoutId="active-pill"
                  className="sketchy-pill"
                  animate={{ rotate: rotation }}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    backgroundColor: 'var(--pink)',
                    boxShadow: '4px 4px 0px var(--text-primary)',
                    zIndex: -1
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 300,
                    damping: 30,
                    mass: 0.8
                  }}
                />
              )}

              <span style={{
                position: 'relative',
                zIndex: 2,
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                transform: isActive ? `rotate(${rotation}deg)` : 'none'
              }}>
                <motion.span
                  animate={isActive ? { scale: [1, 1.2, 1], rotate: [0, 5, 0] } : {}}
                  transition={{ duration: 0.4 }}
                >
                  {icons[i]}
                </motion.span>
                {isActive && (
                  <motion.span
                    initial={{ opacity: 0, x: -5 }}
                    animate={{ opacity: 1, x: 0 }}
                    style={{ fontSize: '14px', fontWeight: 800, whiteSpace: 'nowrap' }}
                  >
                    {item}
                  </motion.span>
                )}
              </span>
            </motion.button>
          );
        })}
      </nav>
    </div>
  );
}

function TaskItem({ task, onUpdate, onDelete }: { task: Task, onUpdate: (id: string, updates: Partial<Task>) => void, onDelete: (id: string) => void }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);

  const onToggle = () => onUpdate(task.id, { completed: !task.completed });

  const handleEditSubmit = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      onUpdate(task.id, { title: editTitle });
      setIsEditing(false);
    }
  };

  const strikethroughVariants = {
    unchecked: { width: '0%', opacity: 0 },
    checked: { width: '100%', opacity: 1 }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.8, rotate: -2 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      exit={{ opacity: 0, scale: 0.5, rotate: 5 }}
      transition={{ type: 'spring', bounce: 0.6 }}
      whileHover={{ scale: 1.02, rotate: 1 }}
      className={`task-card sketchy-border ${task.completed ? 'completed' : ''}`}
    >
      <div className="flex justify-between items-start" style={{ width: '100%' }}>
        <div className="flex items-center gap-sm">
          <div className="sketchy-border-sm" style={{ padding: '4px 8px', fontSize: '12px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <span style={{ color: task.tagColor }}>■</span> {task.project}
          </div>
        </div>
        <button className="action-btn" onClick={() => setIsEditing(!isEditing)}>
          <Info size={16} color="var(--text-secondary)" />
        </button>
      </div>

      <div className="flex items-center gap-md" style={{ padding: '8px 0' }}>
        <div
          className={`task-checkbox sketchy-border-sm ${task.completed ? 'checked' : ''}`}
          onClick={onToggle}
          style={{ width: '20px', height: '20px', borderRadius: '4px', cursor: 'pointer', flexShrink: 0 }}
        >
          {task.completed && <Check size={14} color="var(--border-color)" strokeWidth={3} />}
        </div>

        <div style={{ flex: 1 }}>
          {isEditing ? (
            <input
              type="text"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              onKeyDown={handleEditSubmit}
              className="add-input sketchy-border-sm"
              style={{ width: '100%', padding: '4px 8px' }}
            />
          ) : (
            <div className="text-card-title flex items-center gap-sm" style={{ position: 'relative' }}>
              <span style={{ position: 'relative', display: 'inline-block' }}>
                {task.title}
                <motion.span
                  variants={strikethroughVariants}
                  initial="unchecked"
                  animate={task.completed ? 'checked' : 'unchecked'}
                  transition={{ duration: 0.4, ease: 'easeInOut' }}
                  style={{
                    position: 'absolute',
                    left: 0,
                    top: '50%',
                    height: '2.5px',
                    backgroundColor: 'var(--text-primary)',
                    borderRadius: '2px',
                    transformOrigin: 'left',
                    pointerEvents: 'none'
                  }}
                />
              </span>
              {task.tag === 'Urgent' && (
                <span className="sketchy-border-sm" style={{ backgroundColor: 'var(--red)', color: 'white', padding: '2px 8px', fontSize: '10px', borderRadius: '10px' }}>New</span>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="flex justify-between items-end" style={{ width: '100%' }}>
        <div className="text-meta" style={{ color: 'var(--text-secondary)', fontSize: '12px' }}>
          {task.dueDate ? new Date(task.dueDate).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : 'No date'}
        </div>
        {isEditing && (
          <button className="action-btn delete-btn" onClick={() => onDelete(task.id)}>
            <Trash2 size={14} />
          </button>
        )}
      </div>
    </motion.div>
  );
}
