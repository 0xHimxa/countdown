import React, { useState, useEffect, useCallback } from 'react';
import { CATEGORY_COLORS } from '../utils/goals.js';
import { Trash2, ChevronDown, ChevronUp, DollarSign, CalendarRange } from 'lucide-react';

function pad(n) { return String(n).padStart(2, '0'); }

// ── Compute which phase we're in and what to count down to ──────────
function getPhase(openDate, targetDate) {
  const now    = Date.now();
  const open   = new Date(openDate).getTime();
  const target = new Date(targetDate).getTime();

  if (now < open)    return 'upcoming';   // count to open date
  if (now < target)  return 'active';     // count to deadline
  return 'done';
}

function countdown(to) {
  const diff = new Date(to).getTime() - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days:    Math.floor(diff / 86400000),
    hours:   Math.floor((diff % 86400000) / 3600000),
    minutes: Math.floor((diff % 3600000) / 60000),
    seconds: Math.floor((diff % 60000) / 1000),
  };
}

function progressPct(openDate, targetDate) {
  const start = new Date(openDate).getTime();
  const end   = new Date(targetDate).getTime();
  const now   = Date.now();
  const span  = end - start;
  if (span <= 0) return 100;
  return Math.min(100, Math.max(0, ((now - start) / span) * 100));
}

// ── Single digit block ──────────────────────────────────────────────
function DigitBox({ value, label, color }) {
  return (
    <div className="digit-unit">
      <div className="digit-box" style={{
        borderColor: color + '66',
        boxShadow: `0 0 10px ${color}33, inset 0 1px 0 rgba(255,255,255,0.06)`,
      }}>
        <span className="digit-val" style={{ textShadow: `0 0 10px ${color}` }}>
          {pad(value)}
        </span>
      </div>
      <span className="digit-lbl">{label}</span>
    </div>
  );
}

// ── Status pill ─────────────────────────────────────────────────────
function StatusPill({ phase, openDate }) {
  if (phase === 'upcoming') {
    const daysUntil = Math.ceil((new Date(openDate) - Date.now()) / 86400000);
    return (
      <span className="spill spill-upcoming">
        <span className="sdot" /> Opens in {daysUntil}d
      </span>
    );
  }
  if (phase === 'active') {
    return (
      <span className="spill spill-active">
        <span className="sdot sdot-blink" /> ACTIVE NOW
      </span>
    );
  }
  return (
    <span className="spill spill-done">
      <span className="sdot" /> COMPLETED
    </span>
  );
}

// ── Main card ───────────────────────────────────────────────────────
export default function GoalCard({ goal, onDelete }) {
  const colors = CATEGORY_COLORS[goal.category] || CATEGORY_COLORS.Personal;

  const getState = useCallback(() => ({
    phase: getPhase(goal.openDate, goal.targetDate),
    tick:  Date.now(),
  }), [goal.openDate, goal.targetDate]);

  const [state, setState] = useState(getState);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const id = setInterval(() => setState(getState()), 1000);
    return () => clearInterval(id);
  }, [getState]);

  const phase    = state.phase;
  const isDone   = phase === 'done';

  // Which date to count towards
  const countTo  = phase === 'upcoming' ? goal.openDate : goal.targetDate;
  const cd       = countdown(countTo);
  const pct      = progressPct(goal.openDate, goal.targetDate);

  const fmtDate  = (d) => new Date(d).toLocaleDateString('en-GB', {
    day: 'numeric', month: 'short', year: '2-digit',
  });

  const isFree   = goal.amountUSD === 'FREE' || goal.amountCAD === 'FREE';
  const isVaries = goal.amountUSD === 'Varies';

  const countLabel = phase === 'upcoming' ? 'OPENS IN' : 'DEADLINE IN';

  return (
    <div
      className={`gcard${isDone ? ' gcard-done' : ''}`}
      style={{
        '--cc': colors.border,
        borderColor: isDone ? '#1e2433' : colors.border + '55',
        background: isDone
          ? 'rgba(13,15,20,0.8)'
          : `linear-gradient(145deg, rgba(13,15,20,0.96) 55%, ${colors.glow})`,
      }}
    >
      {/* Top accent shimmer */}
      <div className="gcard-shine" style={{
        background: `linear-gradient(90deg, transparent 0%, ${colors.border}55 50%, transparent 100%)`,
      }} />

      {/* ── HEADER ─────────────────────────────────────── */}
      <div className="gcard-header">
        <div className="gcard-title-group">
          <span className="gcard-emoji">{goal.emoji}</span>
          <div>
            <div className="gcard-title">{goal.title}</div>
            <div className="gcard-pills">
              <span className="cat-pill" style={{
                color: colors.text,
                borderColor: colors.border + '44',
                background: colors.glow,
              }}>{goal.category}</span>
              <StatusPill phase={phase} openDate={goal.openDate} />
            </div>
          </div>
        </div>
        <div className="gcard-actions">
          {(goal.note || goal.amountNote) && (
            <button onClick={() => setExpanded(!expanded)} className="act-btn" title="Details">
              {expanded ? <ChevronUp size={11} /> : <ChevronDown size={11} />}
            </button>
          )}
          <button onClick={() => onDelete(goal.id)} className="act-btn act-del" title="Delete">
            <Trash2 size={11} />
          </button>
        </div>
      </div>

      {/* ── INFO ROW: Dates + Amount ────────────────────── */}
      <div className="gcard-info">
        {/* Date window */}
        <div className="info-seg">
          <div className="info-seg-label">
            <CalendarRange size={8} style={{ color: colors.text }} />
            <span>WINDOW</span>
          </div>
          <div className="date-window">
            <span className="date-open">{fmtDate(goal.openDate)}</span>
            <span className="date-sep" style={{ color: colors.text }}>→</span>
            <span className="date-deadline" style={{ color: colors.text }}>{fmtDate(goal.targetDate)}</span>
          </div>
        </div>

        <div className="info-sep" style={{ background: colors.border + '22' }} />

        {/* Amount */}
        <div className="info-seg info-seg-right">
          <div className="info-seg-label">
            <DollarSign size={8} style={{ color: colors.text }} />
            <span>{(goal.amountLabel || 'COST').toUpperCase()}</span>
          </div>
          {isFree ? (
            <span className="amt-free">FREE</span>
          ) : isVaries ? (
            <span className="amt-varies">Varies</span>
          ) : (
            <div className="amt-stack">
              <span className="amt-usd" style={{ color: colors.text }}>{goal.amountUSD}</span>
              <span className="amt-cad">{goal.amountCAD}</span>
            </div>
          )}
        </div>
      </div>

      {/* ── COUNTDOWN ──────────────────────────────────── */}
      {isDone ? (
        <div className="gcard-done-row">✓ DEADLINE PASSED</div>
      ) : (
        <div className="gcard-countdown">
          <div className="cd-label" style={{ color: colors.text + 'aa' }}>{countLabel}</div>
          <div className="cd-digits">
            <DigitBox value={cd.days}    label="DAYS" color={colors.border} />
            <span className="cd-colon" style={{ color: colors.border }}>:</span>
            <DigitBox value={cd.hours}   label="HRS"  color={colors.border} />
            <span className="cd-colon" style={{ color: colors.border }}>:</span>
            <DigitBox value={cd.minutes} label="MIN"  color={colors.border} />
            <span className="cd-colon" style={{ color: colors.border }}>:</span>
            <DigitBox value={cd.seconds} label="SEC"  color={colors.border} />
          </div>
        </div>
      )}

      {/* ── PROGRESS BAR ───────────────────────────────── */}
      <div className="gcard-progress">
        <div className="prog-labels">
          <span>Opens</span>
          <span style={{ color: colors.text }}>{pct.toFixed(1)}% elapsed</span>
          <span>Deadline</span>
        </div>
        <div className="prog-track">
          <div className="prog-fill" style={{
            width: `${pct}%`,
            background: `linear-gradient(90deg, ${colors.border}55, ${colors.border})`,
          }}>
            {pct > 2 && (
              <span className="prog-dot" style={{
                background: colors.border,
                boxShadow: `0 0 6px ${colors.border}`,
              }} />
            )}
          </div>
        </div>
      </div>

      {/* ── EXPANDED DETAILS ───────────────────────────── */}
      {expanded && (goal.note || goal.amountNote) && (
        <div className="gcard-notes" style={{ borderColor: colors.border + '22' }}>
          {goal.amountNote && <p className="note-money">{goal.amountNote}</p>}
          {goal.note       && <p className="note-body">{goal.note}</p>}
        </div>
      )}
    </div>
  );
}
