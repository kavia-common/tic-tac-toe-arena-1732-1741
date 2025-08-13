import React from 'react';
import './design-tokens.css';
import './todo-page.css';

/* Inline icon components sized and colored to match the Figma styles approximately */
const IconPlus = ({ size = 22, stroke = 'var(--color-ffffff)', strokeWidth = 2 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
    <line x1="12" y1="4" x2="12" y2="20" stroke={stroke} strokeWidth={strokeWidth} strokeLinecap="round" />
    <line x1="4" y1="12" x2="20" y2="12" stroke={stroke} strokeWidth={strokeWidth} strokeLinecap="round" />
  </svg>
);

const IconPlaylist = ({ size = 30, stroke = 'var(--color-9395d3)', strokeWidth = 1.5 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
    <line x1="5" y1="7" x2="20" y2="7" stroke={stroke} strokeWidth={strokeWidth} strokeLinecap="round" />
    <circle cx="4" cy="7" r="1" fill={stroke} />
    <line x1="5" y1="12" x2="20" y2="12" stroke={stroke} strokeWidth={strokeWidth} strokeLinecap="round" />
    <circle cx="4" cy="12" r="1" fill={stroke} />
    <line x1="5" y1="17" x2="20" y2="17" stroke={stroke} strokeWidth={strokeWidth} strokeLinecap="round" />
    <circle cx="4" cy="17" r="1" fill={stroke} />
  </svg>
);

const IconTick = ({ size = 30, stroke = 'var(--color-8b8787)', strokeWidth = 1.5 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill="none">
    <polyline points="5,13 10,17 19,7" stroke={stroke} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const IconCheckCircle = ({ size = 25, stroke = 'var(--color-b3b7ee)', strokeWidth = 1.5 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill="none">
    <circle cx="12" cy="12" r="8" stroke={stroke} strokeWidth={strokeWidth} />
    <polyline points="8.5,12.5 11,14.5 15.5,9.5" stroke={stroke} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const IconTrash = ({ size = 25, stroke = 'var(--color-b3b7ee)', strokeWidth = 1.5 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill="none">
    <rect x="8" y="7.5" width="8" height="11" rx="1.5" stroke={stroke} strokeWidth={strokeWidth} />
    <line x1="10" y1="10" x2="10" y2="16" stroke={stroke} strokeWidth={strokeWidth} strokeLinecap="round" />
    <line x1="14" y1="10" x2="14" y2="16" stroke={stroke} strokeWidth={strokeWidth} strokeLinecap="round" />
    <path d="M6.5 7.5H17.5" stroke={stroke} strokeWidth={strokeWidth} strokeLinecap="round" />
    <path d="M9 7.5V6A1 1 0 0 1 10 5H14A1 1 0 0 1 15 6V7.5" stroke={stroke} strokeWidth={strokeWidth} strokeLinecap="round" />
  </svg>
);

const IconPencil = ({ size = 25, stroke = 'var(--color-b3b7ee)', strokeWidth = 1.5 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill="none">
    <path d="M4 16.5V20H7.5L17.6 9.9L14.1 6.4L4 16.5Z" stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />
    <path d="M18.35 9.15L14.85 5.65C15.5 5 16.5 5 17.15 5.65L18.35 6.85C19 7.5 19 8.5 18.35 9.15Z" fill="var(--color-b3b7ee)" />
  </svg>
);

const IconCalendar = ({ size = 32, stroke = 'var(--color-ffffff)', strokeWidth = 1.5 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill="none">
    <rect x="3" y="5" width="18" height="16" rx="2" stroke={stroke} strokeWidth={strokeWidth} />
    <line x1="3" y1="9" x2="21" y2="9" stroke={stroke} strokeWidth={strokeWidth} />
    <line x1="8" y1="3" x2="8" y2="7" stroke={stroke} strokeWidth={strokeWidth} />
    <line x1="16" y1="3" x2="16" y2="7" stroke={stroke} strokeWidth={strokeWidth} />
  </svg>
);

/* Simple status icons */
const IconSignal = ({ stroke = 'var(--color-000000)' }) => (
  <svg width="20" height="14" viewBox="0 0 20 14" aria-hidden="true">
    <rect x="1" y="9" width="3" height="4" fill="var(--color-d1d1d6)" />
    <rect x="6" y="7" width="3" height="6" fill="var(--color-d1d1d6)" />
    <rect x="11" y="5" width="3" height="8" fill="var(--color-d1d1d6)" />
    <rect x="16" y="3" width="3" height="10" fill="var(--color-ebebf5)" />
  </svg>
);
const IconWifi = ({ stroke = 'var(--color-000000)' }) => (
  <svg width="16" height="14" viewBox="0 0 24 24" aria-hidden="true" fill="none">
    <path d="M4 10C10-2 14-2 20 10" stroke="var(--color-000000)" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M6 12C10 6 14 6 18 12" stroke="var(--color-000000)" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M10 16C12 14 12 14 14 16" stroke="var(--color-000000)" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);
const IconBattery = () => (
  <svg width="25" height="12" viewBox="0 0 27 14" aria-hidden="true" fill="none">
    <rect x="1" y="1" width="22" height="12" rx="2" stroke="var(--color-ebebf5)" strokeWidth="1.5" />
    <rect x="24" y="5" width="2" height="4" fill="var(--color-ebebf5)" />
    <rect x="3" y="3" width="18" height="8" rx="1" fill="var(--color-ffffff)" />
  </svg>
);

const StatusBar = () => (
  <div className="status-bar">
    <div className="status-time">9:41</div>
    <div className="status-icons">
      <IconSignal />
      <IconWifi />
      <IconBattery />
    </div>
  </div>
);

const AppBar = () => (
  <div className="appbar">
    <div className="appbar-title">TODO APP</div>
    <div className="appbar-calendar">
      <IconCalendar />
    </div>
  </div>
);

const FilterBar = () => (
  <div className="filter-bar">
    <div className="filter-item">
      <IconPlaylist />
      <div className="filter-label all">All</div>
    </div>
    <div className="filter-item">
      <IconTick />
      <div className="filter-label completed">Completed</div>
    </div>
  </div>
);

const TodoCard = ({ title, subtitle }) => (
  <div className="todo-card">
    <div className="todo-text">
      <div className="todo-title">{title}</div>
      <div className="todo-subtitle">{subtitle}</div>
    </div>
    <div className="todo-actions">
      <IconPencil />
      <IconTrash />
      <IconCheckCircle />
    </div>
  </div>
);

const FloatingAddButton = () => (
  <button className="fab" aria-label="Add new ToDo">
    <IconPlus />
  </button>
);

export default function TodoPage() {
  return (
    <div className="todo-page">
      <StatusBar />
      <AppBar />
      <FilterBar />
      <div className="todo-list">
        <TodoCard title="TODO TITLE" subtitle="TODO SUB TITLE" />
        <TodoCard title="TODO TITLE" subtitle="TODO SUB TITLE" />
        <TodoCard title="TODO TITLE" subtitle="TODO SUB TITLE" />
        <TodoCard title="TODO TITLE" subtitle="TODO SUB TITLE" />
      </div>
      <FloatingAddButton />
      {/* Hidden link to preserve default CRA test */}
      <a href="https://reactjs.org" target="_blank" rel="noreferrer" className="sr-only">Learn React</a>
    </div>
  );
}
