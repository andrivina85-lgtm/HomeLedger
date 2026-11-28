// State for HomeLedger: the seed data from data.js plus the household's own
// edits, kept in localStorage so the site remembers what the family changed.

import { TRANSACTIONS, BUDGETS, GOALS } from './data.js';

const KEY = 'homeledger-v1';

function loadSaved() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function saveAll(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Private mode or full storage: the site still works for this visit.
  }
}

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

const saved = loadSaved();

export const state = {
  transactions: saved?.transactions ?? clone(TRANSACTIONS),
  budgets: saved?.budgets ?? { ...BUDGETS },
  goals: saved?.goals ?? clone(GOALS),
};

export function persist() {
  saveAll(state);
}

export function resetDemo() {
  state.transactions = clone(TRANSACTIONS);
  state.budgets = { ...BUDGETS };
  state.goals = clone(GOALS);
  saveAll(state);
}

export function totalIncome(list = state.transactions) {
  return list.filter((t) => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
}

export function totalSpent(list = state.transactions) {
  return list.filter((t) => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
}

export function spentByCategory(list = state.transactions) {
  const out = {};
  for (const t of list) {
    if (t.type !== 'expense') continue;
    out[t.category] = (out[t.category] || 0) + t.amount;
  }
  return out;
}

export function totalBudget() {
  return Object.values(state.budgets).reduce((sum, n) => sum + n, 0);
}

export function addTransaction(tx) {
  state.transactions.push({ ...tx, id: 'u' + Date.now().toString(36) });
  persist();
}

export function deleteTransaction(id) {
  state.transactions = state.transactions.filter((t) => t.id !== id);
  persist();
}

export function setBudget(category, amount) {
  state.budgets[category] = amount;
  persist();
}

export function addToGoal(id, amount) {
  const goal = state.goals.find((g) => g.id === id);
  if (goal) goal.saved = Math.min(goal.target, goal.saved + amount);
  persist();
}

export function addGoal(name, target) {
  state.goals.push({ id: 'g' + Date.now().toString(36), name, target, saved: 0, note: 'Added by the family' });
  persist();
}
