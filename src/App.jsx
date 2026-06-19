import React, { useState, useEffect } from 'react';
import { Plus, X, Zap } from 'lucide-react';
import GoalCard from './components/GoalCard.jsx';
import AddGoalPanel from './components/AddGoalPanel.jsx';
import { loadGoals, addGoal, deleteGoal } from './utils/goals.js';
import './index.css';

function Header({ panelOpen, onTogglePanel }) {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const timeStr = time.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const dateStr = time.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: '2-digit' });

  return (
    <div className="widget-header drag-region">
      {/* Brand */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <div className="brand-pulse">
          <Zap size={11} style={{ color: '#00d4ff', position: 'relative', zIndex: 1 }} />
        </div>
        <div>
          <div className="brand-name">DREAM</div>
          <div className="brand-sub">GOAL TRACKER</div>
        </div>
      </div>

      {/* Live Clock */}
      <div className="live-clock">
        <span className="clock-time">{timeStr}</span>
        <span className="clock-date">{dateStr}</span>
      </div>

      {/* Toggle button */}
      <button
        onClick={onTogglePanel}
        className={`header-btn${panelOpen ? ' active' : ''}`}
        title={panelOpen ? 'Close' : 'Add Goal'}
      >
        {panelOpen ? <X size={13} /> : <Plus size={13} />}
      </button>
    </div>
  );
}

function StatsBar({ goals }) {
  const total  = goals.length;
  const active = goals.filter(g => new Date(g.targetDate) > new Date()).length;
  const done   = total - active;

  const totalUSD = goals.reduce((sum, g) => {
    const m = (g.amountUSD || '').replace(/[~,+]/g, '').match(/\$([\d.]+)/);
    return sum + (m ? parseFloat(m[1]) : 0);
  }, 0);

  return (
    <div className="stats-bar">
      <span className="stat-item"><span className="sv sv-c">{total}</span> goals</span>
      <span className="stat-item"><span className="sv sv-g">{active}</span> active</span>
      {done > 0 && <span className="stat-item"><span className="sv sv-a">{done}</span> done</span>}
      {totalUSD > 0 && (
        <span className="stat-item" style={{ marginLeft: 'auto', marginRight: 0 }}>
          <span className="sv sv-m">~${totalUSD.toLocaleString('en-US', { maximumFractionDigits: 0 })} USD</span>
          <span style={{ color: '#2d3748' }}> tracked</span>
        </span>
      )}
      <div className="live-indicator" style={totalUSD > 0 ? { marginLeft: '8px' } : {}}>
        <div className="live-dot" />
        <span>LIVE</span>
      </div>
    </div>
  );
}

function EmptyState({ onAdd }) {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', flex: 1, gap: '12px', padding: '32px 24px',
      textAlign: 'center',
    }}>
      <div style={{ fontSize: '40px', marginBottom: '4px' }}>🎯</div>
      <h2 style={{ fontSize: '13px', fontWeight: 700, color: '#e2e8f0' }}>No goals set</h2>
      <p style={{ fontSize: '11px', color: '#4b5563', lineHeight: 1.6 }}>
        Your future self is waiting. Set your first countdown and start the clock.
      </p>
      <button onClick={onAdd} className="btn-primary" style={{ marginTop: '8px' }}>
        <Plus size={13} /> Add Your First Goal
      </button>
    </div>
  );
}

export default function App() {
  const [goals,     setGoals]     = useState(() => loadGoals());
  const [panelOpen, setPanelOpen] = useState(false);

  const handleAdd = (formData) => {
    setGoals(prev => addGoal(prev, formData));
    setPanelOpen(false);
  };

  const handleDelete = (id) => setGoals(prev => deleteGoal(prev, id));

  // Sort: active soonest first, then expired
  const sorted = [...goals].sort((a, b) => {
    const aExp = new Date(a.targetDate) <= new Date();
    const bExp = new Date(b.targetDate) <= new Date();
    if (aExp !== bExp) return aExp ? 1 : -1;
    return new Date(a.targetDate) - new Date(b.targetDate);
  });

  return (
    <div className="widget-shell" style={{ position: 'relative' }}>
      <div className="scanline" />
      <Header panelOpen={panelOpen} onTogglePanel={() => setPanelOpen(!panelOpen)} />
      <StatsBar goals={goals} />

      {goals.length === 0 ? (
        <EmptyState onAdd={() => setPanelOpen(true)} />
      ) : (
        <div className="goals-list">
          {sorted.map(goal => (
            <GoalCard key={goal.id} goal={goal} onDelete={handleDelete} />
          ))}
        </div>
      )}

      {panelOpen && (
        <AddGoalPanel onAdd={handleAdd} onClose={() => setPanelOpen(false)} />
      )}
    </div>
  );
}
