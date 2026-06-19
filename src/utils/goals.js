// Pre-seeded MUN Canada milestones from goal.md
// Exchange Rate: 1 CAD = $0.7093 USD (as of June 17, 2026)
const SEEDED_GOALS = [
  {
    id: 'mun-1',
    title: 'MUN Application Filed',
    category: 'Career',
    emoji: '🎓',
    openDate:   '2027-01-01',   // applications open Jan 1, 2027
    targetDate: '2027-03-01',   // Priority General Admission deadline
    createdAt:  '2026-06-18T00:00:00.000Z',
    // Amounts
    amountCAD:   'CAD $300',
    amountUSD:   '$212.79 USD',
    amountLabel: 'Application Fee',
    amountNote:  'Non-refundable international application fee paid to MUN portal',
    note: 'Apply on MUN undergraduate portal (General Admission). Upload transcripts + IELTS/Duolingo results.',
    seeded: true,
  },
  {
    id: 'mun-2',
    title: 'Acceptance & PAL Received',
    category: 'Career',
    emoji: '📬',
    openDate:   '2027-04-01',
    targetDate: '2027-04-30',
    createdAt:  '2026-06-18T00:00:00.000Z',
    amountCAD:   'FREE',
    amountUSD:   'FREE',
    amountLabel: 'No Cost',
    amountNote:  'MUN does NOT charge a seat confirmation fee. PAL is provided free by MUN.',
    note: 'Receive admission email from MUN. MUN requests your PAL on your behalf — download from portal when ready.',
    seeded: true,
  },
  {
    id: 'mun-3',
    title: 'Proof of Funds Ready',
    category: 'Finance',
    emoji: '💰',
    openDate:   '2027-05-01',
    targetDate: '2027-05-31',
    createdAt:  '2026-06-18T00:00:00.000Z',
    amountCAD:   'CAD $50,000+',
    amountUSD:   '~$35,465+ USD',
    amountLabel: 'Total Proof of Funds',
    amountNote:  'Bucket 1 GIC: ~$22,895 CAD (~$16,241 USD) · Bucket 2 Sponsor: ~$28,000+ CAD (~$19,860+ USD). Show $50k+ to avoid refusal.',
    note: 'Buy GIC via CIBC/Scotiabank (~$16,241 USD locked). Confirm sponsor account shows $28,000+ CAD with 4–6 months clean transaction history.',
    seeded: true,
  },
  {
    id: 'mun-4',
    title: 'Study Permit & Biometrics',
    category: 'Career',
    emoji: '🛂',
    openDate:   '2027-06-01',
    targetDate: '2027-06-30',
    createdAt:  '2026-06-18T00:00:00.000Z',
    amountCAD:   'CAD $235',
    amountUSD:   '$166.69 USD',
    amountLabel: 'Permit + Biometrics',
    amountNote:  'Study Permit: CAD $150 (~$106.40 USD) · Biometrics: CAD $85 (~$60.29 USD)',
    note: 'Submit full application on IRCC portal with acceptance letter + PAL + GIC receipt + sponsor docs. Attend biometrics at local VAC.',
    seeded: true,
  },
  {
    id: 'mun-5',
    title: 'Visa Decision Expected',
    category: 'Career',
    emoji: '⏳',
    openDate:   '2027-07-01',
    targetDate: '2027-07-31',
    createdAt:  '2026-06-18T00:00:00.000Z',
    amountCAD:   'Varies',
    amountUSD:   'Varies',
    amountLabel: 'Medical Exam (if req.)',
    amountNote:  'No university payments due. Medical exam cost varies by region — only if IRCC requests it.',
    note: 'Monitor IRCC portal daily. Take medical exam if requested with a Canadian-approved physician in your region.',
    seeded: true,
  },
  {
    id: 'mun-6',
    title: "Fly to St. John's 🛫",
    category: 'Life',
    emoji: '✈️',
    openDate:   '2027-08-01',
    targetDate: '2027-08-30',
    createdAt:  '2026-06-18T00:00:00.000Z',
    amountCAD:   'CAD ~$11,800',
    amountUSD:   '~$8,369.74 USD',
    amountLabel: '1st Semester Tuition',
    amountNote:  'First-semester tuition + health/campus fees paid to MUN. Full annual tuition = CAD $22,500. Book flight to Newfoundland.',
    note: 'Register for 1000-level courses online, pay first semester tuition (~$8,370 USD), book flight to St. John\'s, Newfoundland.',
    seeded: true,
  },
];

const STORAGE_KEY = 'dream-widget-goals-v3';

export function loadGoals() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (_) {}
  saveGoals(SEEDED_GOALS);
  return SEEDED_GOALS;
}

export function saveGoals(goals) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(goals));
}

export function addGoal(goals, { title, targetDate, openDate, category, emoji, note, amountUSD, amountCAD, amountLabel }) {
  const newGoal = {
    id: `goal-${Date.now()}`,
    title,
    targetDate,
    openDate: openDate || new Date().toISOString().split('T')[0],
    category: category || 'Personal',
    emoji: emoji || '🎯',
    note: note || '',
    amountUSD:   amountUSD   || '—',
    amountCAD:   amountCAD   || '—',
    amountLabel: amountLabel || 'Cost',
    amountNote:  '',
    createdAt: new Date().toISOString(),
    seeded: false,
  };
  const updated = [...goals, newGoal];
  saveGoals(updated);
  return updated;
}

export function deleteGoal(goals, id) {
  const updated = goals.filter((g) => g.id !== id);
  saveGoals(updated);
  return updated;
}

export const CATEGORIES = ['Career', 'Finance', 'Fitness', 'Life', 'Project', 'Personal'];

export const CATEGORY_COLORS = {
  Career:   { border: '#00d4ff', glow: 'rgba(0,212,255,0.12)',  text: '#00d4ff', badge: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30',    accent: '#00d4ff' },
  Finance:  { border: '#10b981', glow: 'rgba(16,185,129,0.12)', text: '#10b981', badge: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30', accent: '#10b981' },
  Fitness:  { border: '#f59e0b', glow: 'rgba(245,158,11,0.12)', text: '#f59e0b', badge: 'bg-amber-500/10 text-amber-400 border-amber-500/30',   accent: '#f59e0b' },
  Life:     { border: '#ec4899', glow: 'rgba(236,72,153,0.12)', text: '#ec4899', badge: 'bg-pink-500/10 text-pink-400 border-pink-500/30',      accent: '#ec4899' },
  Project:  { border: '#7c3aed', glow: 'rgba(124,58,237,0.12)', text: '#7c3aed', badge: 'bg-violet-500/10 text-violet-400 border-violet-500/30', accent: '#7c3aed' },
  Personal: { border: '#94a3b8', glow: 'rgba(148,163,184,0.12)',text: '#94a3b8', badge: 'bg-slate-500/10 text-slate-400 border-slate-500/30',   accent: '#94a3b8' },
};

export function computeCountdown(targetDate) {
  const now    = Date.now();
  const target = new Date(targetDate).getTime();
  const diff   = target - now;
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true, totalSeconds: 0 };
  const totalSeconds = Math.floor(diff / 1000);
  const days    = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours   = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);
  return { days, hours, minutes, seconds, expired: false, totalSeconds };
}

export function computeProgress(openDate, targetDate) {
  const start = new Date(openDate || targetDate).getTime();
  const end   = new Date(targetDate).getTime();
  const now   = Date.now();
  const total = end - start;
  if (total <= 0) return 100;
  return Math.min(100, Math.max(0, ((now - start) / total) * 100));
}

export function isWindowOpen(openDate, targetDate) {
  const now    = Date.now();
  const open   = new Date(openDate).getTime();
  const target = new Date(targetDate).getTime();
  return now >= open && now <= target;
}

export function isUpcoming(openDate) {
  return Date.now() < new Date(openDate).getTime();
}
