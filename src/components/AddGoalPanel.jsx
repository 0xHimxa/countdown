import React, { useState } from 'react';
import { X, Plus, Target } from 'lucide-react';
import { CATEGORIES, CATEGORY_COLORS } from '../utils/goals.js';

const EMOJIS = ['🎯', '🚀', '💡', '🏆', '💪', '📚', '💰', '🌍', '❤️', '⚡', '🎓', '🛂', '✈️', '🏠', '🧠'];

const panelLabel = {
  fontSize: '9px',
  fontFamily: "'JetBrains Mono', monospace",
  fontWeight: 600,
  color: '#4b5563',
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
  display: 'block',
  marginBottom: '5px',
};

export default function AddGoalPanel({ onAdd, onClose }) {
  const [form, setForm] = useState({
    title: '', openDate: '', targetDate: '',
    category: 'Personal', emoji: '🎯',
    amountUSD: '', amountCAD: '', amountLabel: '',
    note: '',
  });
  const [error,     setError]     = useState('');
  const [emojiOpen, setEmojiOpen] = useState(false);

  const set = (key, val) => setForm(f => ({ ...f, [key]: val }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim())  return setError('Title is required');
    if (!form.targetDate)    return setError('Deadline date is required');
    if (new Date(form.targetDate) <= new Date()) return setError('Deadline must be in the future');
    if (form.openDate && form.openDate > form.targetDate) return setError('Open date must be before deadline');
    setError('');
    onAdd({ ...form, amountUSD: form.amountUSD || '—', amountCAD: form.amountCAD || '—', amountLabel: form.amountLabel || 'Cost' });
  };

  return (
    <div className="slide-panel">
      {/* Header */}
      <div className="widget-header drag-region" style={{ borderBottom: '1px solid rgba(0,212,255,0.08)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
          <Plus size={13} style={{ color: '#00d4ff' }} />
          <span style={{ fontSize: '12px', fontWeight: 700, color: '#e2e8f0' }}>New Goal</span>
        </div>
        <button onClick={onClose} className="header-btn" style={{ marginLeft: 'auto' }}>
          <X size={14} />
        </button>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} style={{
        display: 'flex', flexDirection: 'column', flex: 1,
        overflowY: 'auto', padding: '12px 14px', gap: '11px',
      }}>

        {/* Emoji + Title */}
        <div>
          <label style={panelLabel}>Goal Title</label>
          <div style={{ display: 'flex', gap: '7px' }}>
            <div style={{ position: 'relative' }}>
              <button
                type="button"
                onClick={() => setEmojiOpen(!emojiOpen)}
                style={{
                  width: '36px', height: '36px', fontSize: '16px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: 'rgba(15,17,23,0.9)',
                  border: '1px solid #1e2433', borderRadius: '7px', cursor: 'pointer',
                }}
              >
                {form.emoji}
              </button>
              {emojiOpen && (
                <div style={{
                  position: 'absolute', top: '40px', left: 0, zIndex: 10,
                  background: 'rgba(9,10,14,0.98)', border: '1px solid #1e2433',
                  borderRadius: '10px', padding: '8px', display: 'grid',
                  gridTemplateColumns: 'repeat(5, 1fr)', gap: '4px',
                }}>
                  {EMOJIS.map(em => (
                    <button
                      key={em} type="button"
                      onClick={() => { set('emoji', em); setEmojiOpen(false); }}
                      style={{
                        width: '30px', height: '30px', fontSize: '15px', cursor: 'pointer',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        background: 'transparent', border: 'none', borderRadius: '6px',
                      }}
                      onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.06)'}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                    >
                      {em}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <input className="cyber-input" placeholder="e.g. Launch my SaaS" value={form.title}
              onChange={e => set('title', e.target.value)} style={{ flex: 1 }} />
          </div>
        </div>

        {/* Dates row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
          <div>
            <label style={panelLabel}>Opens On</label>
            <input type="date" className="cyber-input" value={form.openDate}
              onChange={e => set('openDate', e.target.value)}
              max={form.targetDate || undefined} />
          </div>
          <div>
            <label style={panelLabel}>Deadline <span style={{ color: '#ef4444' }}>*</span></label>
            <input type="date" className="cyber-input" value={form.targetDate}
              onChange={e => set('targetDate', e.target.value)}
              min={new Date().toISOString().split('T')[0]} />
          </div>
        </div>

        {/* Amounts row */}
        <div>
          <label style={panelLabel}>Amount / Cost</label>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '5px' }}>
            <input className="cyber-input" placeholder="$212.79 USD" value={form.amountUSD}
              onChange={e => set('amountUSD', e.target.value)} />
            <input className="cyber-input" placeholder="CAD $300" value={form.amountCAD}
              onChange={e => set('amountCAD', e.target.value)} />
          </div>
          <input className="cyber-input" placeholder="Label (e.g. Application Fee)" value={form.amountLabel}
            onChange={e => set('amountLabel', e.target.value)} />
        </div>

        {/* Category */}
        <div>
          <label style={panelLabel}>Category</label>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '5px' }}>
            {CATEGORIES.map(cat => {
              const c = CATEGORY_COLORS[cat] || CATEGORY_COLORS.Personal;
              const active = form.category === cat;
              return (
                <button
                  key={cat} type="button"
                  onClick={() => set('category', cat)}
                  style={{
                    padding: '6px 4px', borderRadius: '6px', fontSize: '10px', fontWeight: 600,
                    cursor: 'pointer', transition: 'all 0.15s',
                    border: `1px solid ${active ? c.border : '#1e2433'}`,
                    background: active ? c.glow : 'rgba(15,17,23,0.9)',
                    color: active ? c.text : '#4b5563',
                    boxShadow: active ? `0 0 8px ${c.border}33` : 'none',
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Note */}
        <div>
          <label style={panelLabel}>Note <span style={{ textTransform: 'none', color: '#374151' }}>(optional)</span></label>
          <textarea className="cyber-input" rows={2} style={{ resize: 'none' }}
            placeholder="What does hitting this goal mean to you?"
            value={form.note} onChange={e => set('note', e.target.value)} />
        </div>

        {error && (
          <p style={{ fontSize: '10px', color: '#ef4444', fontFamily: "'JetBrains Mono', monospace", display: 'flex', alignItems: 'center', gap: '4px' }}>
            ⚠ {error}
          </p>
        )}

        <div style={{ display: 'flex', gap: '7px', paddingTop: '2px' }}>
          <button type="submit" className="btn-primary" style={{ flex: 1, justifyContent: 'center' }}>
            <Target size={12} /> Lock It In
          </button>
          <button type="button" onClick={onClose} className="btn-ghost">Cancel</button>
        </div>
      </form>
    </div>
  );
}
